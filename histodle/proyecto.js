const diccionario = {
  "REINO": "Un estado o territorio gobernado por un monarca.",
  "REINA": "Figura monárquica que ha gobernado reinos como Isabel I o Victoria.",
  "MAYAS": "Civilización mesoamericana destacada por su astronomía y arquitectura.",
  "CLARA": "Clara Campoamor luchó por el voto femenino en la España del siglo XX.",
  "TROYA": "Ciudad legendaria de la Ilíada, escenario de la guerra entre griegos y troyanos.",
  "FEUDO": "Territorio gobernado por un señor feudal en la Edad Media.",
  "JUANA": "Juana la Loca, reina de Castilla e hija de los Reyes Católicos.",
  "LENIN": "Líder de la Revolución Rusa de 1917 y fundador del estado soviético.",
  "VOTOS": "Elemento clave en la historia de las democracias modernas.",
  "FUERO": "Conjunto de leyes locales en la España medieval, otorgadas por el rey."
};

// Lista de palabras posibles
const palabras = Object.keys(diccionario);

// Elegir una palabra aleatoria
const palabra = palabras[Math.floor(Math.random() * palabras.length)];
let intentos = 0;
const maxIntentos = 6;
const historial = document.getElementById('historial');

// Función principal
function comprobar() {
  if (intentos >= maxIntentos) return;

  const entrada = document.getElementById('entrada');
  const intento = entrada.value.toUpperCase();

  if (intento.length !== 5) {
    alert("Por favor, escribe una palabra de 5 letras.");
    return;
  }

  let resultado = "";
  for (let i = 0; i < 5; i++) {
    if (intento[i] === palabra[i]) {
      resultado += intento[i];
    } else {
      resultado += "-";
    }
  }

  historial.innerHTML += intento + " → " + resultado + "<br>";

  if (resultado === palabra) {
    historial.innerHTML += `<b>🎉 ¡Correcto! La palabra era ${palabra}</b><br>`;
    historial.innerHTML += `<i>📖 ${diccionario[palabra]}</i><br>`;
    entrada.disabled = true;
  }

  intentos++;

  if (intentos === maxIntentos && resultado !== palabra) {
    historial.innerHTML += `<b>😢 Has perdido. La palabra era ${palabra}</b><br>`;
    historial.innerHTML += `<i>📖 ${diccionario[palabra]}</i><br>`;
    entrada.disabled = true;
  }

  entrada.value = "";
  entrada.focus();
}

// Permitir pulsar Enter
document.getElementById('entrada').addEventListener('keyup', function(e) {
  if (e.key === "Enter") comprobar();
});

