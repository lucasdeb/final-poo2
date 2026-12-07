"use strict";

const Pack = function (gb, minutos, dias, precio) {

    if (gb < 0 || minutos < 0 || dias < 0 || precio < 0){
        throw new Error("Los valores del pack no pueden ser negativos.");
    }
    this.mb = gb * 1024;
    this.minutos = minutos;
    this.dias = dias;
    this.precio = precio;
};

module.exports = Pack;
