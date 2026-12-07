const f = require("./factories");
const consumoFactory = require("../src/consumoFactory");
const ConsumoInternet = require("../src/consumoInternet");
const ConsumoMinutos = require("../src/consumoMinutos");

const crearEscenario = () => {
    const compania = f.crearCompania();
    const pack = compania.packsDisponibles()[1];
    const cliente = f.crearCliente(500);
    compania.registrarCliente(cliente);
    return { compania, pack, cliente };
};

describe("Compania telefonica", () => {
    test("tiene los packs predefinidos", () => {
        const { compania } = crearEscenario();
        expect(compania.packsDisponibles()).toHaveLength(2);
    });

    test("no se puede crear un pack con valores negativos", () => {
        expect(() => f.crearPack(-3)).toThrow("no pueden ser negativos");
    });

    test("vende un pack a un cliente registrado", () => {
        const { compania, pack, cliente } = crearEscenario();
        compania.venderPack(cliente.numeroDeLinea, pack, f.crearFecha(1));
        expect(cliente.obtenerSaldo()).toBe(350);
    });

    test("no vende a un cliente no registrado", () => {
        const { compania, pack } = crearEscenario();
        expect(() => compania.venderPack("000", pack, f.crearFecha(1))).toThrow("El cliente no esta registrado");
    });

    test("no vende un pack que no esta disponible", () => {
        const { compania, cliente } = crearEscenario();
        expect(() => compania.venderPack(cliente.numeroDeLinea, f.crearPack(), f.crearFecha(1)))
            .toThrow("El pack no esta disponible");
    });

    test("informa cuanto le queda disponible al cliente", () => {
        const { compania, pack, cliente } = crearEscenario();
        compania.venderPack(cliente.numeroDeLinea, pack, f.crearFecha(1));
        compania.registrarConsumo(cliente.numeroDeLinea,
            { tipo: "internet", mb: 24, inicio: f.crearFecha(2), fin: f.crearFecha(2, 11) });
        expect(compania.mbDisponibles(cliente.numeroDeLinea, f.crearFecha(3))).toBe(1000);
        expect(compania.minutosDisponibles(cliente.numeroDeLinea, f.crearFecha(3))).toBe(100);
    });

    test("no queda disponible si el pack vencio", () => {
        const { compania, pack, cliente } = crearEscenario();
        compania.venderPack(cliente.numeroDeLinea, pack, f.crearFecha(1));
        expect(compania.mbDisponibles(cliente.numeroDeLinea, f.crearFecha(8))).toBe(0);
    });

    test("el cliente adquiere la instancia del pack y consumir no la modifica", () => {
        const { compania, pack, cliente } = crearEscenario();
        compania.venderPack(cliente.numeroDeLinea, pack, f.crearFecha(1));
        cliente.registrarConsumo(f.crearConsumoMinutos(30));
        expect(cliente.compraActual().pack).toBe(pack);
        expect(pack.minutos).toBe(100);
    });

    test("registra un consumo informado por el sistema externo", () => {
        const { compania, pack, cliente } = crearEscenario();
        compania.venderPack(cliente.numeroDeLinea, pack, f.crearFecha(1));
        compania.registrarConsumo(cliente.numeroDeLinea,
            { tipo: "minutos", minutos: 5, inicio: f.crearFecha(2), fin: f.crearFecha(2, 11) });
        expect(cliente.compraActual().minutosDisponibles()).toBe(95);
    });
});

describe("Consumo factory", () => {
    test("crea un consumo de internet", () => {
        expect(consumoFactory.crearConsumo({ tipo: "internet" })).toBeInstanceOf(ConsumoInternet);
    });

    test("crea un consumo de minutos", () => {
        expect(consumoFactory.crearConsumo({ tipo: "minutos" })).toBeInstanceOf(ConsumoMinutos);
    });

    test("rechaza un tipo incorrecto", () => {
        expect(() => consumoFactory.crearConsumo({ tipo: "sms" })).toThrow("Tipo de consumo incorrecto.");
    });
});
