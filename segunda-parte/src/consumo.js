"use strict";

const Consumo = function (inicio, fin) {
    this.inicio = inicio;
    this.fin = fin;

    this.ocurrioEntre = function (desde, hasta) {
        return (desde === null || this.inicio >= desde)
            && (hasta === null || this.fin <= hasta);
    };
};

module.exports = Consumo;
