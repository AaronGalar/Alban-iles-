const { SuperArray } = require("./ejercicio_2_aaron_galar");

describe("Pruebas para el ejercicio de SuperArray", () => {
  test("Caso para comprobar funcionamiento: matriz 3x2", () => {
    const arr = new SuperArray(1, 2, 3, 4, 5, 6);
    const resultado = arr.snail(3, 2);
    expect(resultado).toEqual([
      [1, 6],
      [2, 5],
      [3, 4],
    ]);
  });

  test("Caso para comprobar funcionamiento: matriz 2x3", () => {
    const arr = new SuperArray(10, 20, 30, 40, 50, 60);
    const resultado = arr.snail(2, 3);
    expect(resultado).toEqual([
      [10, 40, 50],
      [20, 30, 60],
    ]);
  });

  test("Prueba matriz mínima: 1x1", () => {
    const arr = new SuperArray();
    arr.push(999);
    const resultado = arr.snail(1, 1);
    expect(resultado).toEqual([[999]]);
  });

  test("Prueba matriz columna larga: 250x1", () => {
    const arr = new SuperArray();
    for (let i = 1; i <= 250; i++) {
      arr.push(i);
    }
    const resultado = arr.snail(250, 1);
    for (let i = 0; i < 250; i++) {
      expect(resultado[i][0]).toBe(i + 1);
    }
  });

  test("Caso de error: tamaño incompatible, no se puede formar matriz", () => {
    const arr = new SuperArray(1, 2, 3, 4, 5);
    const resultado = arr.snail(2, 3);
    expect(resultado).toEqual([]);
  });

  test("Prueba límite máximo: matriz 250x250", () => {
    const arr = new SuperArray();
    for (let i = 1; i <= 62500; i++) {
      arr.push(i);
    }
    const resultado = arr.snail(250, 250);
    expect(resultado.length).toBe(250);
    expect(resultado[0].length).toBe(250);
    expect(resultado[249].length).toBe(250);
  });

  test("Prueba matriz fila larga: 1x250", () => {
    const arr = new SuperArray();
    for (let i = 1; i <= 250; i++) {
      arr.push(i);
    }
    const resultado = arr.snail(1, 250);
    expect(resultado.length).toBe(1);
    expect(resultado[0].length).toBe(250);
    expect(resultado[0][0]).toBe(1);
    expect(resultado[0][249]).toBe(250);
  });

  test("Prueba array vacío: debe devolver array vacío", () => {
    const arr = new SuperArray();
    const resultado = arr.snail(0, 0);
    expect(resultado).toEqual([]);
  });
});
