const f = require("./factories");

describe("App ilimitada", () => {
    test("la app incluida no descuenta datos", () => {
        const cliente = f.crearClienteConPack(500, f.crearPackConApp("WhatsApp"));
        cliente.registrarConsumo(f.crearConsumoInternet(5000, 2, "WhatsApp"));
        expect(cliente.compraActual().mbDisponibles()).toBe(1024);
        expect(cliente.historial()).toHaveLength(1);
    });

    test("otra app sí descuenta datos", () => {
        const cliente = f.crearClienteConPack(500, f.crearPackConApp("WhatsApp"));
        cliente.registrarConsumo(f.crearConsumoInternet(24, 2, "Instagram"));
        expect(cliente.compraActual().mbDisponibles()).toBe(1000);
    });

    test("un pack sin app ilimitada descuenta WhatsApp", () => {
        const cliente = f.crearClienteConPack();
        cliente.registrarConsumo(f.crearConsumoInternet(24, 2, "WhatsApp"));
        expect(cliente.compraActual().mbDisponibles()).toBe(1000);
    });

    test("la app ilimitada deja de funcionar al vencer el pack", () => {
        const cliente = f.crearClienteConPack(500, f.crearPackConApp("WhatsApp"));
        expect(() => cliente.registrarConsumo(f.crearConsumoInternet(10, 9, "WhatsApp")))
            .toThrow("No tiene disponible");
    });
});
