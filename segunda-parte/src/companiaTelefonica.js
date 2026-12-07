"use strict";
const consumoFactory = require("./consumoFactory");
const Pack = require("./pack");
const AppIlimitada = require("./appIlimitada");

const CompaniaTelefonica = function () {
    const clientes = [];
    const packs = [ new Pack(2.5, 1000, 30, 400),new Pack(1, 100, 7, 150), new Pack(1, 100, 7, 200, new AppIlimitada("WhatsApp"))];

    this.registrarCliente = function (cliente) {
        clientes.push(cliente);
    };

    this.agregarPack = function (pack) {
        packs.push(pack);
    };

    this.packsDisponibles = function () {
        return [...packs];
    };

    this.buscarCliente = function (numeroDeLinea) {
        const cliente = clientes.find((c) => c.numeroDeLinea === numeroDeLinea);
        if (!cliente)
            throw new Error("El cliente no está registrado.");
        return cliente;
    };

    this.venderPack = function (numeroDeLinea, pack, fecha) {
        if (!packs.includes(pack))
            throw new Error("El pack no está disponible.");
        this.buscarCliente(numeroDeLinea).comprar(pack, fecha);
    };

    this.mbDisponibles = function (numeroDeLinea, fecha) {
        return this.buscarCliente(numeroDeLinea).mbDisponibles(fecha);
    };

    this.minutosDisponibles = function (numeroDeLinea, fecha) {
        return this.buscarCliente(numeroDeLinea).minutosDisponibles(fecha);
    };

    this.registrarConsumo = function (numeroDeLinea, datos) {
        this.buscarCliente(numeroDeLinea).registrarConsumo(consumoFactory.crearConsumo(datos));
    };
};

module.exports = CompaniaTelefonica;
