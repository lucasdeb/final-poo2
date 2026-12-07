"use strict";
const SinAppIlimitada = require("./sinAppIlimitada");

const Pack = function (gb, minutos, dias, precio, appIlimitada = new SinAppIlimitada()) {

    if (gb < 0 || minutos < 0 || dias < 0 || precio < 0){
        throw new Error("Los valores del pack no pueden ser negativos.");
    }
    this.mb = gb * 1024;
    this.minutos = minutos;
    this.dias = dias;
    this.precio = precio;
    this.appIlimitada = appIlimitada;
};

module.exports = Pack;
