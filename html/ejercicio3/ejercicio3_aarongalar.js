//CARGAR LAS COSAS POR SI ACASO
document.addEventListener("DOMContentLoaded", function () {
  //ELEMENTOS BASE
  const input = document.getElementById("nuevatarea");
  const boton = document.getElementById("agregarboton");
  const lista = document.getElementById("listatareas");

  //  FUNCIÓN PARA PEDIR PERMISO NOTIFICACIONES - MDN DOCUMENTACIÓN

  function notifyMe(texto) {
    if (!("Notification" in window)) {
      // COMPROBAR SI EL NAVEGADOR SOPORTA NOTIFICACIONES
      alert(
        "Este navegador no es compatible con las notificaciones de escritorio"
      );
    } else if (Notification.permission === "granted") {
      // SI YA TIENE PERMISO, MOSTRAR DIRECTAMENTE LA NOTIFICACIÓN
      new Notification("OLE OLE LOS CARACOLEH", { body: texto });
    } else if (Notification.permission !== "denied") {
      // SI NO TIENE PERMISO, SOLICITARLO
      Notification.requestPermission().then(function (permission) {
        if (permission === "granted") {
          new Notification("o no ", { body: texto });
        }
      });
    }
  }

  // GUARDAR CON LOCALSTORAGE
  function guardar() {
    const tareas = lista.innerHTML; // VER SINTAXIS HTML
    localStorage.setItem("misTareas", tareas); // EJEMPLO DE CLASE
  }

  // CARGAR LAS TAREAS GUARDADAS (SI EXISTEN)
  const tareasGuardadas = localStorage.getItem("misTareas");
  if (tareasGuardadas) {
    lista.innerHTML = tareasGuardadas; //RECONSTRUIR LA LISTA DESDE LOCALSTORAGE
    //POR CADA ELEMENTO VOLVER A AÑADIRLE EL EVENTO CLICK CON UN FOR
    const elementos = lista.getElementsByTagName("li");
    for (let i = 0; i < elementos.length; i++) {
      tachar(elementos[i]);
    }
  }
  //TACHAR  CON UNA FUNCIÓN

  function tachar(tarea) {
    tarea.onclick = function () {
      // SI YA ESTÁ TACHADA, QUITAR EL TACHADO
      if (tarea.style.textDecoration === "line-through") {
        tarea.style.textDecoration = "none";
      } else {
        tarea.style.textDecoration = "line-through";
        notifyMe(tarea.innerText);
      }
      guardar();
    };
  }

  // AÑADIR NUEVAS TAREAS A LA LISTA
  boton.onclick = function () {
    const texto = input.value; // OBTENER EL TEXTO DEL INPUT

    // COMPROBAMOS QUE NO ESTE VACIO

    if (texto !== "") {
      const li = document.createElement("li"); // CREAR NUEVO ELEMENTO
      li.innerText = texto; // AÑADIR TEXTO
      lista.appendChild(li); // AÑADIRLO LISTA
      tachar(li); // AÑADIR FUNCIÓN TACHAR
      input.value = "";
      guardar();
    }
  };
});
