const f = require("./factories");

describe("Renovación automática", () => {
    test("sin activarla no se renueva", () => {
        const cliente = f.crearClienteConPack();
        expect(() => cliente.registrarConsumo(f.crearConsumoInternet(24, 9))).toThrow("No tiene disponible");
        expect(cliente.obtenerSaldo()).toBe(350);
    });

    test("se renueva si el pack venció", () => {
        const cliente = f.crearClienteConPack();
        cliente.activarRenovacionAutomatica();
        cliente.registrarConsumo(f.crearConsumoInternet(24, 9));
        expect(cliente.obtenerSaldo()).toBe(200);
        expect(cliente.compraActual().mbDisponibles()).toBe(1000);
    });

    test("se renueva al agotarse", () => {
        const cliente = f.crearClienteConPack();
        cliente.activarRenovacionAutomatica();
        cliente.registrarConsumo(f.crearConsumoInternet(1024));
        cliente.registrarConsumo(f.crearConsumoMinutos(100));
        expect(cliente.obtenerSaldo()).toBe(200);
        expect(cliente.compraActual().minutosDisponibles()).toBe(100);
    });

    test("no se renueva sin saldo", () => {
        const cliente = f.crearClienteConPack(150);
        cliente.activarRenovacionAutomatica();
        expect(() => cliente.registrarConsumo(f.crearConsumoInternet(24, 9))).toThrow("No tiene disponible");
    });
});
