// serie de fibonacci con gemini e iteradores

const fibonacci = {
    count: 10, // Vamos a generar los 10 primeros números
};

// 1. La llamada a for..of busca este método en el objeto.
fibonacci[Symbol.iterator] = function () {
    // ...devuelve el objeto iterador con su estado inicial.
    let [previous, current] = [0, 1];
    const limit = this.count;
    let currentCount = 0;

    // 2. A partir de aquí, for..of solo usa este objeto.
    return {
    // 3. next() se llama en cada iteración del bucle.
        next() {
            // 4. Debe devolver un objeto { done: ..., value: ... }
            if (currentCount < limit) {
                // Guardamos el valor actual para devolverlo
                const valueToReturn = previous;

                // Calculamos los siguientes dos números de la secuencia
                [previous, current] = [current, previous + current];

                currentCount++;

                // Devolvemos el valor para esta iteración
                return { done: false, value: valueToReturn };
            }
            // Si hemos alcanzado el límite, terminamos la iteración
            return { done: true };
        },
    };
};

// --- Ejemplo de Uso ---
console.log(`La serie de Fibonacci para ${fibonacci.count} números:`);
for (const num of fibonacci) {
    console.log(num);
}

// 1.7 Crea una clase llamada StringTransformer para trabajar diferentes
// transformaciones de un string inicial con diferentes métodos. El
// constructor debe admitir un dato de tipo string y guardarlo como
// atributo, y no trabajar sobre él. Debe implementar diferentes métodos:
// - split_to_char: Conversión de todo el string a array de caracteres uno
// por uno
// - random: La ordenación de los caracteres de manera aleatoria
// - invert_char_order: La inversión del orden de caracteres
// - without_vowels: Quitar las vocales
// - without_consonants: Quitar las consonantes.
// - to_word_array: Array de palabras
// - invert_word_order: Inversión del orden de las palabras del string

function getRandomInt(max) {
    return Math.floor(Math.random() * max);
}

class StringTransformer {
    constructor(inputData) {
        this.inputData = inputData;
    }

    split_to_char() {
        return this.inputData.split('');
    }

    // random() {
    //     const charArray = this.split_to_char();
    //     charArray.sort((a, b) => (getRandomInt(10000) * b.charCodeAt()) - (getRandomInt(1000) * a.charCodeAt()));
    //     return charArray;
    // }

    random() {
        const charArray = this.split_to_char();
        charArray.sort((a, b) => 0.5 - Math.random());
        return charArray.join('');
    }

    invert_char_order() {
        // return this.split_to_char().reverse().join('');
        let result = '';
        for (let i = this.inputData.length - 1; i >= 0; i--) {
            result += this.inputData[i];
        }
        return result;
    }

    without_vowels() {
        let result = '';
        for (let i = 0; i < this.inputData.length; i++) {
            // if (this.inputData[i] != 'a' && this.inputData[i] != 'e' && this.inputData[i] != 'i' && this.inputData[i] != 'o' && this.inputData[i] != 'u') {
            //     result += this.inputData[i];
            // }
            if (!'aeiou'.includes(this.inputData[i])) {
                result += this.inputData[i];
            }
        }
        return result;
    }
}

const superString = new StringTransformer('Hola que tal');
