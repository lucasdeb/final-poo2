"use strict";
const Consumo = require("./consumo");

const ConsumoInternet = function (datos) {
    Consumo.call(this, datos.inicio, datos.fin);

    this.mb = datos.mb;

    this.mbADescontar = function () {
        return this.mb;
    };

    this.minutosADescontar = function () {
        return 0;
    };

    this.es = (tipo) => tipo === "internet";
};

ConsumoInternet.prototype = Object.create(Consumo.prototype);
ConsumoInternet.prototype.constructor = ConsumoInternet;

module.exports = ConsumoInternet;
