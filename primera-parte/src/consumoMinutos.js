"use strict";
const Consumo = require("./consumo");

const ConsumoMinutos = function (datos) {
    Consumo.call(this, datos.inicio, datos.fin);

    this.minutos = datos.minutos;

    this.mbADescontar = function () {
        return 0;
    };

    this.minutosADescontar = function () {
        return this.minutos;
    };

    this.es = (tipo) => tipo === "minutos";
};

ConsumoMinutos.prototype = Object.create(Consumo.prototype);
ConsumoMinutos.prototype.constructor = ConsumoMinutos;

module.exports = ConsumoMinutos;
