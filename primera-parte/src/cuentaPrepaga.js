"use strict";

const CuentaPrepaga = function () {
    let saldo = 0;

    this.obtenerSaldo = function () {
        return saldo;
    };

    this.cargar = function (monto) {
        if (monto <= 0)
            throw new Error("El monto a cargar debe ser mayor a cero.");
        saldo += monto;
    };

    this.alcanzaPara = function (monto) {
        return monto <= saldo;
    };

    this.debitar = function (monto) {
        if (!this.alcanzaPara(monto))
            throw new Error("Saldo insuficiente.");
        saldo -= monto;
    };
};

module.exports = CuentaPrepaga;
