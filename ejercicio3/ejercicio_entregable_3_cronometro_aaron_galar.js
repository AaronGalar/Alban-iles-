const cronometro = document.getElementById("timer");

let segundos = 0;
let minutos = 0;

let cronoenmarcha = false;

function añadirCero(numero) {
  if (numero < 10) {
    return "0" + numero;
  } else {
    return numero.toString();
  }
}

setInterval(function () {
  if (cronoenmarcha) {
    actualizarCronometro();
  }
}, 1000);

document.addEventListener("click", function () {
  cronoenmarcha = !cronoenmarcha;
});

function actualizarCronometro() {
  segundos++;

  if (segundos === 60) {
    minutos++;
    segundos = 0;
  }

  let textoMinutos = añadirCero(minutos);
  let textoSegundos = añadirCero(segundos);

  cronometro.textContent = textoMinutos + ":" + textoSegundos;
}

module.exports = {
  añadirCero,
  actualizarCronometro,
};
