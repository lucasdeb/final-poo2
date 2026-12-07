"use strict";

const AppIlimitada = function (nombre) {
    this.cubre = function (app) {
        return app === nombre;
    };
};

module.exports = AppIlimitada;
