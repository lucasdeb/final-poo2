"use strict";

const SinCompra = function () {
    this.pack = null;

    this.consumos = () => [];
    this.mbDisponibles = () => 0;
    this.minutosDisponibles = () => 0;
    this.estaVencida = (fecha) => true;
    this.estaActiva = (fecha) => false;
    this.puedeCubrir = (consumo) => false;
};

module.exports = SinCompra;
