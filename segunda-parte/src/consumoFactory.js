"use strict";
const ConsumoInternet = require("./consumoInternet");
const ConsumoMinutos = require("./consumoMinutos");

const consumoFactory = {
    crearConsumo: function (datos) {
        const consumo = [new ConsumoInternet(datos), new ConsumoMinutos(datos)]
            .find((posible) => posible.es(datos.tipo));

        if (!consumo)
            throw new Error("Tipo de consumo incorrecto.");

        return consumo;
    }
};

module.exports = consumoFactory;
