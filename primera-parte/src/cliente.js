"use strict";
const CuentaPrepaga = require("./cuentaPrepaga");
const Compra = require("./compra");
const SinCompra = require("./sinCompra");

const Cliente = function (nombreCompleto, numeroDeLinea) {
    const cuenta = new CuentaPrepaga();
    const compras = [new SinCompra()];
    let renovacionAutomatica = false;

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

    this.mbDisponibles = function (fecha) {
        return this.compraActual().estaVencida(fecha) ? 0 : this.compraActual().mbDisponibles();
    };

    this.minutosDisponibles = function (fecha) {
        return this.compraActual().estaVencida(fecha) ? 0 : this.compraActual().minutosDisponibles();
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

        if (!this.compraActual().puedeCubrir(consumo))
            throw new Error("No tiene disponible para este consumo.");

        this.compraActual().agregarConsumo(consumo);

        this.renovarSiCorresponde(consumo.fin);
    };

    this.historial = function (desde = null, hasta = null) {
        return compras
            .flatMap((registro) => registro.consumos())
            .filter((consumo) => consumo.ocurrioEntre(desde, hasta))
            .sort((a, b) => a.inicio - b.inicio);
    };
};

module.exports = Cliente;
