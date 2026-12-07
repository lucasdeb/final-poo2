const Pack = require("../src/pack");
const Cliente = require("../src/cliente");
const CompaniaTelefonica = require("../src/companiaTelefonica");
const ConsumoInternet = require("../src/consumoInternet");
const ConsumoMinutos = require("../src/consumoMinutos");
const AppIlimitada = require("../src/appIlimitada");

const crearFecha = (dia, hora = 10) => new Date(2026, 0, dia, hora);

const crearPack = (gb = 1, minutos = 100, dias = 7, precio = 150) =>
    new Pack(gb, minutos, dias, precio);

const crearPackConApp = (app = "WhatsApp") =>
    new Pack(1, 100, 7, 200, new AppIlimitada(app));

const crearCliente = (saldo = 0, numeroDeLinea = "1155550000") => {
    const cliente = new Cliente("Ana Perez", numeroDeLinea);
    if (saldo > 0)
        cliente.cargarSaldo(saldo);
    return cliente;
};

const crearClienteConPack = (saldo = 500, pack = crearPack()) => {
    const cliente = crearCliente(saldo);
    cliente.comprar(pack, crearFecha(1));
    return cliente;
};

const crearConsumoInternet = (mb, dia = 2, app = "Chrome") =>
    new ConsumoInternet({ mb, app, inicio: crearFecha(dia, 10), fin: crearFecha(dia, 11) });

const crearConsumoMinutos = (minutos, dia = 2) =>
    new ConsumoMinutos({ minutos, inicio: crearFecha(dia, 12), fin: crearFecha(dia, 13) });

const crearCompania = () => new CompaniaTelefonica();

module.exports = {
    crearFecha,
    crearPack,
    crearPackConApp,
    crearCliente,
    crearClienteConPack,
    crearConsumoInternet,
    crearConsumoMinutos,
    crearCompania
};
