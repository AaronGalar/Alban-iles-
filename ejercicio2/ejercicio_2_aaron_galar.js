class SuperArray extends Array {
  snail(filas, columnas) {
    // Si no son números válidos, devuelvo vacío
    if (filas * columnas !== this.length || filas <= 0 || columnas <= 0) {
      return [];
    }
// Creo la matriz vacía
    const matriz = [];
    for (let i = 0; i < filas; i++) {
      matriz.push([]);
    }
 
    // Uso una variable para ir cogiendo los números del array
    let posicion = 0;

    // Recorro cada columna
    for (let columna = 0; columna < columnas; columna++) {
      // Si la columna es par, bajo hacia abajo
      if (columna % 2 === 0) {
        for (let fila = 0; fila < filas; fila++) {
          matriz[fila][columna] = this[posicion];
          posicion++;
        }
      }
      // Si la columna es impar, subo hacia arriba
      else {
        for (let fila = filas - 1; fila >= 0; fila--) {
          matriz[fila][columna] = this[posicion];
          posicion++;
        }
      }
    }

    return matriz;
  }
}

module.exports = { SuperArray };
