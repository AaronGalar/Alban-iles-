const { isLeapYear} = require('./ejercicio_1_aaron_galar.js');

describe('Pruebas para compobar el primer if  year', () => {
  test('year = 2000', () => {
    expect(isLeapYear("2000")).toBeTruthy();
  });

  test('year menor que 1900', () => {
    expect(isLeapYear("1800")).toBeFalsy();
  });

  test('year mayor que 100000', () => {
    expect(isLeapYear("100001")).toBeFalsy();
  });
test('year = "abcd", no es numero por tanto tiene que salir falso', () => {
  expect(isLeapYear("abcd")).toBeFalsy();
});

test('year = 2024  siendo numero,no string debería salir falso', () => {
  expect(isLeapYear(2024)).toBeFalsy();
});
test('year = "2000.5" contiene decimal, debería ser falso', () => {
  expect(isLeapYear("2000.5")).toBeFalsy();
});

});
