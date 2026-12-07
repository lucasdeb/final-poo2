const f = require("./factories");

describe("Consumos", () => {
    test("un consumo de internet descuenta datos", () => {
        const cliente = f.crearClienteConPack();
        cliente.registrarConsumo(f.crearConsumoInternet(24));
        expect(cliente.compraActual().mbDisponibles()).toBe(1000);
        expect(cliente.compraActual().minutosDisponibles()).toBe(100);
    });

    test("un consumo de minutos descuenta minutos", () => {
        const cliente = f.crearClienteConPack();
        cliente.registrarConsumo(f.crearConsumoMinutos(10));
        expect(cliente.compraActual().minutosDisponibles()).toBe(90);
        expect(cliente.compraActual().mbDisponibles()).toBe(1024);
    });

    test("no puede consumir más datos que los disponibles", () => {
        const cliente = f.crearClienteConPack();
        expect(() => cliente.registrarConsumo(f.crearConsumoInternet(1025))).toThrow("No tiene disponible");
        expect(cliente.historial()).toHaveLength(0);
    });

    test("no puede consumir más minutos que los disponibles", () => {
        const cliente = f.crearClienteConPack();
        expect(() => cliente.registrarConsumo(f.crearConsumoMinutos(101))).toThrow("No tiene disponible");
    });

    test("no puede consumir sin pack", () => {
        const cliente = f.crearCliente(500);
        expect(() => cliente.registrarConsumo(f.crearConsumoInternet(1))).toThrow("No tiene disponible");
    });

    test("no puede consumir con el pack vencido", () => {
        const cliente = f.crearClienteConPack();
        expect(() => cliente.registrarConsumo(f.crearConsumoInternet(1, 9))).toThrow("No tiene disponible");
    });

    test("el historial está ordenado por fecha", () => {
        const cliente = f.crearClienteConPack();
        const segundo = f.crearConsumoInternet(10, 4);
        const primero = f.crearConsumoMinutos(10, 2);
        cliente.registrarConsumo(segundo);
        cliente.registrarConsumo(primero);
        expect(cliente.historial()).toEqual([primero, segundo]);
    });

    test("el historial se puede filtrar por inicio y fin", () => {
        const cliente = f.crearClienteConPack();
        const delMedio = f.crearConsumoInternet(10, 3);
        cliente.registrarConsumo(f.crearConsumoInternet(10, 2));
        cliente.registrarConsumo(delMedio);
        cliente.registrarConsumo(f.crearConsumoInternet(10, 5));
        expect(cliente.historial(f.crearFecha(3, 0), f.crearFecha(4, 0))).toEqual([delMedio]);
    });

    test("el historial se puede filtrar solo por inicio o solo por fin", () => {
        const cliente = f.crearClienteConPack();
        const primero = f.crearConsumoInternet(10, 2);
        const segundo = f.crearConsumoInternet(10, 4);
        cliente.registrarConsumo(primero);
        cliente.registrarConsumo(segundo);
        expect(cliente.historial(f.crearFecha(3))).toEqual([segundo]);
        expect(cliente.historial(null, f.crearFecha(3))).toEqual([primero]);
    });
});
