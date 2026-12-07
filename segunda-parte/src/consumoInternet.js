"use strict";
const Consumo = require("./consumo");

const ConsumoInternet = function (datos) {
    Consumo.call(this, datos.inicio, datos.fin);

    this.mb = datos.mb;
    this.app = datos.app;
    this.es = (tipo) => tipo === "internet";

    this.mbADescontar = function (compra) {
        return compra.cubreApp(this.app) ? 0 : this.mb;
    };

    this.minutosADescontar = function () {
        return 0;
    };
};

ConsumoInternet.prototype = Object.create(Consumo.prototype);
ConsumoInternet.prototype.constructor = ConsumoInternet;

module.exports = ConsumoInternet;
