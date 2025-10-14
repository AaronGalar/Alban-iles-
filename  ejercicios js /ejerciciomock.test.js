const { mapWithCb } = require('./ejerciciomock.js');

describe('Tests para mapWithCb', () => {
  test('devuelve mismo array si callback es identidad', () => {
    expect(mapWithCb([1], x => x)).toEqual([1]);
  });

  test('multiplica elementos por 2', () => {
    expect(mapWithCb([1, 2, 3], x => x * 2)).toEqual([2, 4, 6]);
  });

  test('suma 10 a cada elemento', () => {
    expect(mapWithCb([1, 2], x => x + 10)).toEqual([11, 12]);
  });

  test('lanza error si el primer argumento no es un array', () => {
    expect(() => mapWithCb('no es array', x => x)).toThrow();
  });

  test('lanza error si el segundo argumento no es una función', () => {
    expect(() => mapWithCb([1, 2, 3], 123)).toThrow();
  });

  test('devuelve [] si se le pasa []', () => {
    expect(mapWithCb([], x => x * 5)).toEqual([]);
  });
});
