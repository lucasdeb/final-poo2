const f = require("./factories");

describe("Compra de packs", () => {
    test("comprar debita el precio del pack", () => {
        const cliente = f.crearClienteConPack(500);
        expect(cliente.obtenerSaldo()).toBe(350);
    });

    test("el pack comprado tiene todo disponible", () => {
        const cliente = f.crearClienteConPack(500, f.crearPack(2.5, 1000, 30, 400));
        expect(cliente.compraActual().mbDisponibles()).toBe(2560);
        expect(cliente.compraActual().minutosDisponibles()).toBe(1000);
    });

    test("vence según la duración del pack", () => {
        const cliente = f.crearClienteConPack();
        expect(cliente.compraActual().fechaDeVencimiento()).toEqual(f.crearFecha(8));
        expect(cliente.compraActual().estaVencida(f.crearFecha(7))).toBe(false);
        expect(cliente.compraActual().estaVencida(f.crearFecha(8))).toBe(true);
    });

    test("no puede comprar sin saldo suficiente", () => {
        const cliente = f.crearCliente(100);
        expect(() => cliente.comprar(f.crearPack(), f.crearFecha(1))).toThrow("Saldo insuficiente.");
        expect(cliente.compraActual().estaActiva(f.crearFecha(1))).toBe(false);
    });

    test("no puede comprar si tiene un pack activo", () => {
        const cliente = f.crearClienteConPack();
        expect(() => cliente.comprar(f.crearPack(), f.crearFecha(2))).toThrow("Ya tiene un pack activo.");
        expect(cliente.obtenerSaldo()).toBe(350);
    });

    test("puede comprar si el anterior venció", () => {
        const cliente = f.crearClienteConPack();
        cliente.comprar(f.crearPack(), f.crearFecha(8));
        expect(cliente.obtenerSaldo()).toBe(200);
    });

    test("puede comprar si el anterior se agotó", () => {
        const cliente = f.crearClienteConPack();
        cliente.registrarConsumo(f.crearConsumoInternet(1024));
        cliente.registrarConsumo(f.crearConsumoMinutos(100));
        cliente.comprar(f.crearPack(), f.crearFecha(3));
        expect(cliente.compraActual().mbDisponibles()).toBe(1024);
    });

    test("no está agotado si todavía quedan minutos", () => {
        const cliente = f.crearClienteConPack();
        cliente.registrarConsumo(f.crearConsumoInternet(1024));
        expect(cliente.compraActual().estaAgotada()).toBe(false);
    });
});
