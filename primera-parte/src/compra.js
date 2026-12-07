"use strict";

const Compra = function (pack, fecha) {
    const consumos = [];
    const vencimiento = new Date(fecha);
    vencimiento.setDate(vencimiento.getDate() + pack.dias);

    this.pack = pack;

    this.consumos = function () {
        return [...consumos];
    };

    this.fechaDeVencimiento = function () {
        return vencimiento;
    };

    this.mbDisponibles = function () {
        return consumos.reduce((resto, consumo) => resto - consumo.mbADescontar(), pack.mb);
    };

    this.minutosDisponibles = function () {
        return consumos.reduce((resto, consumo) => resto - consumo.minutosADescontar(), pack.minutos);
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
            && consumo.mbADescontar() <= this.mbDisponibles()
            && consumo.minutosADescontar() <= this.minutosDisponibles();
    };

    this.agregarConsumo = function (consumo) {
        consumos.push(consumo);
    };
};

module.exports = Compra;
