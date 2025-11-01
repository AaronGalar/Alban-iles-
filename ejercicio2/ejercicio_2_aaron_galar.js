class SuperArray extends Array {
  snail(rowsCount, colsCount) {
    if (
      rowsCount * colsCount !== this.length ||
      rowsCount <= 0 ||
      colsCount <= 0
    ) {
      return [];
    }

    const matriz = [];
    for (let i = 0; i < rowsCount; i++) {
      matriz.push([]);
    }

    let currentIndex = 0;

    for (let currentCol = 0; currentCol < colsCount; currentCol++) {
      if (currentCol % 2 === 0) {
        for (let currentRow = 0; currentRow < rowsCount; currentRow++) {
          matriz[currentRow][currentCol] = this[currentIndex];
          currentIndex++;
        }
      } else {
        for (let currentRow = rowsCount - 1; currentRow >= 0; currentRow--) {
          matriz[currentRow][currentCol] = this[currentIndex];
          currentIndex++;
        }
      }
    }

    return matriz;
  }
}

module.exports = {
  SuperArray,
};
