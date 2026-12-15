function findFarmland(land: number[][]): number[][] {
  const m = land.length;
  const n = land[0].length;

  const result: number[][] = [];

  for (let r = 0; r < m; r++) {
    for (let c = 0; c < n; c++) {
      if (
        land[r][c] === 1 &&
        (r === 0 || land[r - 1][c] === 0) &&
        (c === 0 || land[r][c - 1] === 0)
      ) {
        let bottomRow = r;
        let rightCol = c;

        while (
          rightCol + 1 < n &&
          land[r][rightCol + 1] === 1
        ) {
          rightCol++;
        }

        while (
          bottomRow + 1 < m &&
          land[bottomRow + 1][c] === 1
        ) {
          bottomRow++;
        }

        result.push([
          r,
          c,
          bottomRow,
          rightCol
        ]);
      }
    }
  }

  return result;
}