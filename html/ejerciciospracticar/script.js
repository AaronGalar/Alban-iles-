// 1️⃣ Seleccionamos los elementos del HTML
const contadorElemento = document.getElementById("contador");
const boton = document.getElementById("boton");
const mensaje = document.getElementById("mensaje");

// 2️⃣ Creamos una variable para guardar el número
let numero = 0;

// 3️⃣ Definimos la función que se ejecutará al hacer clic
function sumarContador() {
  // Aumenta el número
  numero++;

  // Muestra el nuevo número en el HTML
  contadorElemento.textContent = numero;

  // Si llegas a 5 clics, cambia el mensaje
  if (numero === 5) {
    mensaje.textContent = "¡Has hecho 5 clics!";
  }
}

// 4️⃣ Asignamos la función al evento de clic del botón
boton.addEventListener("click", sumarContador);
