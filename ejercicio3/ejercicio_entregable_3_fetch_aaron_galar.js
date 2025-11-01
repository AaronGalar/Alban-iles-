window.onload = () => {
  console.log("Página cargada correctamente");
};

async function mostrarArticulo1() {
  let respuesta = await fetch("https://jsonplaceholder.typicode.com/posts/1");
  console.log("Estado de la petición:", respuesta.status);

  if (respuesta.status === 404) {
    alert("¡Este artículo no existe!");
  } else {
    let datos = await respuesta.json();
    mostrarArticulo(datos);
  }
}

async function mostrarArticuloPorNumero() {
  let numero = document.getElementById("selectorArticulo").value;
  let respuesta = await fetch(
    "https://jsonplaceholder.typicode.com/posts/" + numero
  );
  console.log("Estado de la petición:", respuesta.status);

  if (respuesta.status === 404) {
    alert("Te has equivocado");
  } else {
    let datos = await respuesta.json();
    mostrarArticulo(datos);
  }
}

async function mostrarTodosLosArticulos() {
  let respuesta = await fetch("https://jsonplaceholder.typicode.com/posts");
  console.log("Estado de la petición:", respuesta.status);

  if (respuesta.status !== 200) {
    alert("Error al obtener los artículos");
    return;
  }

  let datos = await respuesta.json();
  mostrarTablaDeArticulos(datos);
}

function mostrarArticulo(articulo) {
  let contenedor = document.getElementById("contenedorArticulos");
  contenedor.innerHTML = `
        <h2>${articulo.title}</h2>
        <p>${articulo.body}</p>
        <hr>
    `;
}

function mostrarTablaDeArticulos(articulos) {
  let contenedor = document.getElementById("contenedorArticulos");

  let tabla = `
        <table border="1">
            <tr>
                <th>ID</th>
                <th>Título</th>
                <th>Contenido</th>
            </tr>
    `;

  for (let articulo of articulos) {
    tabla += `
            <tr>
                <td>${articulo.id}</td>
                <td>${articulo.title}</td>
                <td>${articulo.body}</td>
            </tr>
        `;
  }

  tabla += `</table>`;

  contenedor.innerHTML = tabla;
}
