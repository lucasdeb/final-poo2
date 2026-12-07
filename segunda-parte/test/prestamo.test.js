const f = require("./factories");

const crearEscenario = () => ({
    ana: f.crearClienteConPack(),
    beto: f.crearCliente(500, "1155551111")
});

describe("Préstamos", () => {
    test("descuenta del pack del que presta", () => {
        const { ana, beto } = crearEscenario();
        ana.prestar(beto, 100, 20, f.crearFecha(2));
        expect(ana.compraActual().mbDisponibles()).toBe(924);
        expect(ana.compraActual().minutosDisponibles()).toBe(80);
    });

    test("se registra en el que otorga y en el que recibe", () => {
        const { ana, beto } = crearEscenario();
        ana.prestar(beto, 100, 0, f.crearFecha(2));
        expect(ana.prestamosOtorgados()).toEqual(beto.prestamosRecibidos());
        expect(beto.prestamoActual().otorgante).toBe(ana);
        expect(beto.prestamoActual().receptor).toBe(beto);
    });

    test("vence junto con el pack del que presta", () => {
        const { ana, beto } = crearEscenario();
        ana.prestar(beto, 100, 0, f.crearFecha(5));
        expect(beto.prestamoActual().fechaDeVencimiento()).toEqual(ana.compraActual().fechaDeVencimiento());
        expect(() => beto.registrarConsumo(f.crearConsumoInternet(10, 8))).toThrow("No tiene disponible");
    });

    test("el que recibe puede consumir del préstamo", () => {
        const { ana, beto } = crearEscenario();
        ana.prestar(beto, 100, 20, f.crearFecha(2));
        beto.registrarConsumo(f.crearConsumoInternet(40, 3));
        beto.registrarConsumo(f.crearConsumoMinutos(5, 3));
        expect(beto.prestamoActual().mbDisponibles()).toBe(60);
        expect(beto.prestamoActual().minutosDisponibles()).toBe(15);
    });

    test("no se puede prestar a quien tiene un pack activo", () => {
        const { ana } = crearEscenario();
        const carla = f.crearClienteConPack();
        expect(() => ana.prestar(carla, 100, 0, f.crearFecha(2))).toThrow("activo");
        expect(ana.compraActual().mbDisponibles()).toBe(1024);
    });

    test("no se puede prestar a quien tiene un préstamo activo", () => {
        const { ana, beto } = crearEscenario();
        ana.prestar(beto, 100, 0, f.crearFecha(2));
        expect(() => ana.prestar(beto, 100, 0, f.crearFecha(3))).toThrow("préstamo activo");
    });

    test("se puede volver a prestar cuando el préstamo se agotó", () => {
        const { ana, beto } = crearEscenario();
        ana.prestar(beto, 100, 0, f.crearFecha(2));
        beto.registrarConsumo(f.crearConsumoInternet(100, 2));
        ana.prestar(beto, 50, 0, f.crearFecha(3));
        expect(beto.prestamosRecibidos()).toHaveLength(2);
    });

    test("no puede prestar sin un pack activo", () => {
        const { ana, beto } = crearEscenario();
        expect(() => beto.prestar(ana, 10, 0, f.crearFecha(2))).toThrow("No tiene un pack activo.");
    });

    test("no puede prestar más de lo disponible", () => {
        const { ana, beto } = crearEscenario();
        expect(() => ana.prestar(beto, 100, 101, f.crearFecha(2))).toThrow("No tiene disponible para prestar.");
        expect(ana.compraActual().mbDisponibles()).toBe(1024);
    });

    test("no puede prestar cantidades negativas o vacías", () => {
        const { ana, beto } = crearEscenario();
        expect(() => ana.prestar(beto, -10, 0, f.crearFecha(2))).toThrow("incorrecta");
        expect(() => ana.prestar(beto, 0, 0, f.crearFecha(2))).toThrow("incorrecta");
    });
});
