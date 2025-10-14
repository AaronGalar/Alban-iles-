// 15.Crea una función que convierta de Farenheit a Celsius. Define otra que
// convierta de Celsius a Farenheit. Define una tercera que haga las dos cosas
// dependiendo el input, es decir, se añadirá un argumento para decidir cómo
// tiene que ser la conversión.

function farenheitToCelsius(farenheit_value) {
    let celsius_value = (farenheit_value - 32) / 1.8;
    return celsius_value;
}

console.log(farenheitToCelsius(338) == 170);


let celsiusToFarenheit = function(celsius_value) {
    let farenheit_value = (celsius_value * 1.8) + 32;
    return farenheit_value;
}

console.log(celsiusToFarenheit(10) == 50);


const convertTemperature = (value, isCelsius) => {
    let result;
    if (isCelsius) {
        result = celsiusToFarenheit(value);
    } else {
        result = farenheitToCelsius(value);
    }
    return result;
}

const convertTemperature2 = (value, isCelsius = true) => {
    let result;
    if (isCelsius) {
        result = celsiusToFarenheit(value);
    } else {
        result = farenheitToCelsius(value);
    }
    return result;
}


const convertTemperature3 = (value, function_to_convert) => {
    return function_to_convert(value);
}

console.log(convertTemperature(10, celsiusToFarenheit) == 50);


convertTemperature3(10, (celsius_value) => {
    return (celsius_value * 1.8) + 32;
})


let super_variable = 12;
console.log("super variable 1:", super_variable);


function test_variable() {
    let super_variable = 24;
    console.log("super variable 3:", super_variable);
}

console.log("super variable 2:", super_variable);

test_variable();

console.log("super variable 4:", super_variable);