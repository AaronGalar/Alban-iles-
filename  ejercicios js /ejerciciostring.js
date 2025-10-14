/* Crea una clase llamada StringTransformer para trabajar diferentes
transformaciones de un string inicial con diferentes métodos. El
constructor debe admitir un dato de tipo string y guardarlo como
atributo, y no trabajar sobre él. Debe implementar diferentes métodos:
- split_to_char: Conversión de todo el string a array de caracteres uno
por uno
- random: La ordenación de los caracteres de manera aleatoria
- invert_char_order: La inversión del orden de caracteres
- without_vowels: Quitar las vocales
- without_consonants: Quitar las consonantes.
- to_word_array: Array de palabras
- invert_word_order: Inversión del orden de las palabras del string */ 

class StringTransformer {
    constructor (dato = "string") {

        this.dato = dato 
    }
    split_to_char () {
       return this.dato.split("") 
    }
random() {
  let array = this.dato.split("");
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array.join("");
}

} 
