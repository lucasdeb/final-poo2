"use strict";
const Compra = require("./compra");
const Pack = require("./pack");

const Prestamo = function (otorgante, receptor, mb, minutos, fecha, vencimiento) {
    Compra.call(this, new Pack(mb / 1024, minutos, 0, 0), fecha, vencimiento);

    this.otorgante = otorgante;
    this.receptor = receptor;
};

Prestamo.prototype = Object.create(Compra.prototype);
Prestamo.prototype.constructor = Prestamo;

module.exports = Prestamo;
