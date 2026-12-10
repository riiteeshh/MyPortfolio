import type { GridCell } from "./pickFilledCells";

const NEIGHBOUR_OFFSETS = [[1, 0], [0, 1], [1, 1], [1, -1]];

export function linkNeighbourCells(cells: GridCell[]): [number, number][] {
  const index = new Map(cells.map(([gx, gy], i) => [`${gx},${gy}`, i]));
  return cells.flatMap(([gx, gy], i) =>
    NEIGHBOUR_OFFSETS.map(([dx, dy]) => index.get(`${gx + dx},${gy + dy}`))
      .filter((j): j is number => j !== undefined)
      .map((j): [number, number] => [i, j])
  );
}
