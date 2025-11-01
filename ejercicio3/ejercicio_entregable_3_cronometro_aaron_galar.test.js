describe("Funciones del cronómetro", () => {
  let timerElement;
  let cronometroModule;

  beforeEach(() => {
    document.body.innerHTML = `<div id="timer">00:00</div>`;
    timerElement = document.getElementById("timer");

    jest.resetModules();
    cronometroModule = require("./ejercicio_entregable_3_cronometro_aaron_galar.js");
  });

  describe("añadirCero()", () => {
    test('devuelve "00" para 0', () => {
      expect(cronometroModule.añadirCero(0)).toBe("00");
    });

    test('devuelve "09" para 9', () => {
      expect(cronometroModule.añadirCero(9)).toBe("09");
    });

    test('devuelve "10" para 10', () => {
      expect(cronometroModule.añadirCero(10)).toBe("10");
    });

    test('devuelve "99" para 99', () => {
      expect(cronometroModule.añadirCero(99)).toBe("99");
    });
  });

  describe("actualizarCronometro()", () => {
    test("actualiza a 00:01 ", () => {
      cronometroModule.actualizarCronometro();
      expect(timerElement.textContent).toBe("00:01");
    });

    test("actualiza a 00:59 ", () => {
      for (let i = 0; i < 59; i++) {
        cronometroModule.actualizarCronometro();
      }
      expect(timerElement.textContent).toBe("00:59");
    });

    test("pasa a 01:00 ", () => {
      for (let i = 0; i < 60; i++) {
        cronometroModule.actualizarCronometro();
      }
      expect(timerElement.textContent).toBe("01:00");
    });

    test("llega a 99:59 como  extremo", () => {
      for (let i = 0; i < 99 * 60 + 59; i++) {
        cronometroModule.actualizarCronometro();
      }
      expect(timerElement.textContent).toBe("99:59");
    });
  });
});
