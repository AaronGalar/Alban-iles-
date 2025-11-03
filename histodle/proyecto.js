
const diccionario = {
  REINO: "Un estado o territorio gobernado por un monarca.",
  REINA: "Figura monárquica que ha gobernado reinos como Isabel de Castilla.",
  MAYAS: "Civilización mesoamericana destacada por su astronomía y arquitectura.",
  CLARA: "Clara Campoamor luchó por el voto femenino en la España del siglo XX.",
  TROYA: "Ciudad legendaria de la Ilíada, escenario de la guerra entre griegos y troyanos.",
  FEUDO: "Territorio gobernado por un señor feudal en la Edad Media.",
  JUANA: "Juana I, reina de Castilla e hija de los Reyes Católicos.",
  LENIN: "Líder de la Revolución Rusa de 1917 y fundador del estado soviético.",
  VOTOS: "Elemento clave en la historia de las democracias modernas.",
  FUERO: "Conjunto de leyes locales en la España medieval, otorgadas por el rey.",
};

const palabras = Object.keys(diccionario);
const palabra = palabras[Math.floor(Math.random() * palabras.length)];

const maxIntentos = 6;
let intentos = 0;
let tablero = document.getElementById("tablero");
let historial = document.getElementById("historial");

// Generar el tablero 6x5 dinámicamente
for (let i = 0; i < maxIntentos * 5; i++) {
  const celda = document.createElement("div");
  celda.classList.add("celda");
  tablero.appendChild(celda);
}

// Función principal
function comprobar() {
  const entrada = document.getElementById("entrada");
  const intento = entrada.value.toUpperCase();

  if (intento.length !== 5) {
    alert("Por favor, escribe una palabra de 5 letras.");
    return;
  }

  if (intentos >= maxIntentos) return;

  const celdas = tablero.querySelectorAll(".celda");
  const filaInicio = intentos * 5;

  for (let i = 0; i < 5; i++) {
    const celda = celdas[filaInicio + i];
    celda.textContent = intento[i];

    if (intento[i] === palabra[i]) {
      celda.classList.add("correcta");
    } else if (palabra.includes(intento[i])) {
      celda.classList.add("casi");
    } else {
      celda.classList.add("incorrecta");
    }
  }

  historial.innerHTML += `<div>${intento}</div>`;

  if (intento === palabra) {
    historial.innerHTML += `<b>🎉 ¡Correcto! La palabra era ${palabra}</b><br>`;
    historial.innerHTML += `<i>📖 ${diccionario[palabra]}</i><br>`;
    entrada.disabled = true;
    return;
  }

  intentos++;

  if (intentos === maxIntentos) {
    historial.innerHTML += `<b>😢 Has perdido. La palabra era ${palabra}</b><br>`;
    historial.innerHTML += `<i>📖 ${diccionario[palabra]}</i><br>`;
    entrada.disabled = true;
  }

  entrada.value = "";
  entrada.focus();
}

// Permitir pulsar Enter
document.getElementById("entrada").addEventListener("keyup", (e) => {
  if (e.key === "Enter") comprobar();
});



