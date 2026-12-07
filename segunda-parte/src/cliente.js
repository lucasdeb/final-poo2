"use strict";
const CuentaPrepaga = require("./cuentaPrepaga");
const Compra = require("./compra");
const SinCompra = require("./sinCompra");
const Prestamo = require("./prestamo");

const Cliente = function (nombreCompleto, numeroDeLinea) {
    const cuenta = new CuentaPrepaga();
    const compras = [new SinCompra()];
    let renovacionAutomatica = false;
    const prestamosOtorgados = [];
    const prestamosRecibidos = [];

    this.nombreCompleto = nombreCompleto;
    this.numeroDeLinea = numeroDeLinea;

    this.cargarSaldo = function (monto) {
        cuenta.cargar(monto);
    };

    this.obtenerSaldo = function () {
        return cuenta.obtenerSaldo();
    };

    this.compraActual = function () {
        return compras[compras.length - 1];
    };

    this.comprar = function (pack, fecha) {
        if (this.compraActual().estaActiva(fecha))
            throw new Error("Ya tiene un pack activo.");
        cuenta.debitar(pack.precio);
        compras.push(new Compra(pack, fecha));
    };

    this.comprasVigentes = function (fecha) {
        return [...prestamosRecibidos.slice(-1), this.compraActual()]
            .filter((compra) => !compra.estaVencida(fecha));
    };

    this.mbDisponibles = function (fecha) {
        return this.comprasVigentes(fecha)
            .reduce((total, compra) => total + compra.mbDisponibles(), 0);
    };

    this.minutosDisponibles = function (fecha) {
        return this.comprasVigentes(fecha)
            .reduce((total, compra) => total + compra.minutosDisponibles(), 0);
    };

    this.activarRenovacionAutomatica = function () {
        renovacionAutomatica = true;
    };

    this.renovarSiCorresponde = function (fecha) {
        const { pack } = this.compraActual();
        if (renovacionAutomatica && pack && !this.compraActual().estaActiva(fecha)
            && cuenta.alcanzaPara(pack.precio))
            this.comprar(pack, fecha);
    };

    this.registrarConsumo = function (consumo) {
        this.renovarSiCorresponde(consumo.inicio);

        const compra = this.comprasVigentes(consumo.inicio)
            .find((c) => c.puedeCubrir(consumo));

        if (!compra)
            throw new Error("No tiene disponible para este consumo.");

        compra.agregarConsumo(consumo);

        this.renovarSiCorresponde(consumo.fin);
    };

    this.historial = function (desde = null, hasta = null) {
        return [...compras, ...prestamosRecibidos]
            .flatMap((registro) => registro.consumos())
            .filter((consumo) => consumo.ocurrioEntre(desde, hasta))
            .sort((a, b) => a.inicio - b.inicio);
    };

    this.prestamoActual = function () {
        return prestamosRecibidos[prestamosRecibidos.length - 1];
    };

    this.prestamosOtorgados = function () {
        return [...prestamosOtorgados];
    };

    this.prestamosRecibidos = function () {
        return [...prestamosRecibidos];
    };

    this.puedeRecibirPrestamo = function (fecha) {
        return !this.compraActual().estaActiva(fecha)
            && !prestamosRecibidos.some((prestamo) => prestamo.estaActiva(fecha));
    };

    this.recibirPrestamo = function (prestamo) {
        prestamosRecibidos.push(prestamo);
    };

    this.prestar = function (receptor, mb, minutos, fecha) {
        const compra = this.compraActual();

        if (mb < 0 || minutos < 0 || mb + minutos === 0)
            throw new Error("La cantidad a prestar es incorrecta.");
        if (!compra.estaActiva(fecha))
            throw new Error("No tiene un pack activo.");
        if (!receptor.puedeRecibirPrestamo(fecha))
            throw new Error("El receptor todavía tiene un pack o préstamo activo.");
        if (mb > compra.mbDisponibles() || minutos > compra.minutosDisponibles())
            throw new Error("No tiene disponible para prestar.");

        const prestamo = new Prestamo(this, receptor, mb, minutos, fecha, compra.fechaDeVencimiento());
        compra.agregarPrestamo(prestamo);
        prestamosOtorgados.push(prestamo);
        receptor.recibirPrestamo(prestamo);

        this.renovarSiCorresponde(fecha);
    };
};

module.exports = Cliente;
