// Define a function capitalize_last_name() that accepts as
// argument a string with a (single) first and a (single) last name,
// and returns a string in which only the first letter of the first name
// is uppercase, whereas all letters of the last name are
// uppercase; in otherwords, 'marisa tomei' becomes 'Marisa
// TOMEI'. (Tip: use str.split() to split a str into separate words.) If
// something other than a str object is passed as an argument, the
// function should raise a TypeError. (Tip: you can use isistance() to
// check whether an object is of a particular type.) If the str does
// not consist of exactly two words, the function should raise a
// ValueError

// test cases
// ---------------------------------------
// - si tiene más de dos palabras o menos de dos palabras -> ValueError
//   - input: "luis miguel garcia" -> ValueError
//   - input: "eduardo pacheco rodriguez" -> ValueError
//   - input: "luis" -> ValueError
//   - input: "marisa  tomei" -> ValueError -> OPCIONAL, DISEÑAR
// - si el argumento no es un string -> TypeError
//   - input: 2025 -> TypeError
//   - input: [1, 2, 3] -> TypeError
// - tiene que devolver el nombre con la primera letra mayúscula y el apellido, todos mayúsculas
//   - input: "jane doe" -> "Jane DOE"
//   - input: "mArIa garcia" -> "Maria GARCIA"
//   - input: "marisa tomei" -> "Marisa TOMEI"

const tester = require('./capitalizeLastName.js');

test('nombre largo', () => {
    expect(() => tester.capitalize_last_name('luis miguel garcia')).toThrow(ValueError);
    expect(() => tester.capitalize_last_name('eduardo pacheco rodriguez')).toThrow(ValueError);
    expect(() => tester.capitalize_last_name('marisa  tomei')).toThrow(ValueError);
});

test('nombre corto', () => {
    expect(() => tester.capitalize_last_name('luis')).toThrow(ValueError);
});

test('no string', () => {
    expect(() => tester.capitalize_last_name(2025)).toThrow(TypeError);
    expect(() => tester.capitalize_last_name([1, 2, 3])).toThrow(TypeError);
});

test('entrada correcta', () => {
    expect(tester.capitalize_last_name('jane doe')).toBe('Jane DOE');
    expect(tester.capitalize_last_name('mArIa garcia')).toBe('Maria GARCIA');
    expect(tester.capitalize_last_name('marisa tomei')).toBe('Marisa TOMEI');
});
