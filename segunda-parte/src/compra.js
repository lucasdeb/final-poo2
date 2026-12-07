"use strict";

const calcularVencimiento = (fecha, dias) => {
    const vencimiento = new Date(fecha);
    vencimiento.setDate(vencimiento.getDate() + dias);
    return vencimiento;
};

const Compra = function (pack, fecha, vencimiento = calcularVencimiento(fecha, pack.dias)) {
    const consumos = [];
    const prestamos = [];

    this.pack = pack;

    this.consumos = function () {
        return [...consumos];
    };

    this.fechaDeVencimiento = function () {
        return vencimiento;
    };

    this.cubreApp = function (app) {
        return pack.appIlimitada.cubre(app);
    };

    this.mbPrestados = function () {
        return prestamos.reduce((total, prestamo) => total + prestamo.pack.mb, 0);
    };

    this.minutosPrestados = function () {
        return prestamos.reduce((total, prestamo) => total + prestamo.pack.minutos, 0);
    };

    this.agregarPrestamo = function (prestamo) {
        prestamos.push(prestamo);
    };

    this.mbDisponibles = function () {
        return consumos.reduce((resto, consumo) => resto - consumo.mbADescontar(this),
            pack.mb - this.mbPrestados());
    };

    this.minutosDisponibles = function () {
        return consumos.reduce((resto, consumo) => resto - consumo.minutosADescontar(),
            pack.minutos - this.minutosPrestados());
    };

    this.estaVencida = function (fecha) {
        return fecha >= vencimiento;
    };

    this.estaAgotada = function () {
        return this.mbDisponibles() === 0 && this.minutosDisponibles() === 0;
    };

    this.estaActiva = function (fecha) {
        return !this.estaVencida(fecha) && !this.estaAgotada();
    };

    this.puedeCubrir = function (consumo) {
        return !this.estaVencida(consumo.inicio)
            && consumo.mbADescontar(this) <= this.mbDisponibles()
            && consumo.minutosADescontar() <= this.minutosDisponibles();
    };

    this.agregarConsumo = function (consumo) {
        consumos.push(consumo);
    };
};

module.exports = Compra;
