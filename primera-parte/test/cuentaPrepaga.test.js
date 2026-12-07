const CuentaPrepaga = require("../src/cuentaPrepaga");

describe("Cuenta prepaga", () => {
    test("empieza sin saldo", () => {
        expect(new CuentaPrepaga().obtenerSaldo()).toBe(0);
    });

    test("cargar suma saldo", () => {
        const cuenta = new CuentaPrepaga();
        cuenta.cargar(100);
        cuenta.cargar(50);
        expect(cuenta.obtenerSaldo()).toBe(150);
    });

    test("no se puede cargar un monto negativo", () => {
        const cuenta = new CuentaPrepaga();
        expect(() => cuenta.cargar(-10)).toThrow("mayor a cero");
    });

    test("se puede debitar todo el saldo", () => {
        const cuenta = new CuentaPrepaga();
        cuenta.cargar(100);
        cuenta.debitar(100);
        expect(cuenta.obtenerSaldo()).toBe(0);
    });

    test("no se puede debitar más que el saldo", () => {
        const cuenta = new CuentaPrepaga();
        cuenta.cargar(100);
        expect(() => cuenta.debitar(101)).toThrow("Saldo insuficiente.");
        expect(cuenta.obtenerSaldo()).toBe(100);
    });
});
