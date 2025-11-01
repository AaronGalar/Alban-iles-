var miEtiqueta = document.createElement("p");
var miTexto = document.createTextNode("Soy capaz de insertar elementos en el DOM");
/* Buscamos nodo padre existente*/
var element = document.getElementsByTagName("body")[0];
/* Añadimos nodos; Usamos orden correcto */
miEtiqueta.appendChild(miTexto);
element.appendChild(miEtiqueta);