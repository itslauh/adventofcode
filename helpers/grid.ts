export type Grid<T> = T[][];
export type Point = { row: number; col: number };
export type CardinalDirection = "n" | "e" | "s" | "w";

const CARDINAL_STEPS: Record<CardinalDirection, Point> = {
  n: { row: -1, col: 0 },
  e: { row: 0, col: 1 },
  s: { row: 1, col: 0 },
  w: { row: 0, col: -1 },
};

export const ORTHOGONAL_DIRECTIONS: Point[] = Object.values(CARDINAL_STEPS);
export const DIAGONAL_DIRECTIONS: Point[] = [
  { row: -1, col: -1 },
  { row: -1, col: 1 },
  { row: 1, col: -1 },
  { row: 1, col: 1 },
];
export const OCTO_DIRECTIONS: Point[] = [
  ...ORTHOGONAL_DIRECTIONS,
  ...DIAGONAL_DIRECTIONS,
];

/**
 * Parses a multiline string into a two-dimensional grid.
 * Mirrors the grid parsing approach used in the 2024 day 4 solution.
 */
export function parseGrid<T = string>(
  input: string,
  mapper: (char: string, point: Point) => T = (char) => char as unknown as T,
  rowDelimiter: RegExp | string = /\r?\n/
): Grid<T> {
  return input
    .split(rowDelimiter)
    .filter((line) => line.length > 0)
    .map((line, rowIndex) =>
      line
        .split("")
        .map((char, colIndex) => mapper(char, { row: rowIndex, col: colIndex }))
    );
}

/** Returns basic metadata about a grid. */
export function gridDimensions<T>(grid: Grid<T>) {
  return { rows: grid.length, cols: grid[0]?.length ?? 0 };
}

/** Checks if the provided point is inside the grid bounds. */
export function inBounds<T>(grid: Grid<T>, point: Point): boolean {
  const { rows, cols } = gridDimensions(grid);
  return (
    point.row >= 0 && point.col >= 0 && point.row < rows && point.col < cols
  );
}

/** Iterates over every cell in the grid, exposing the value and its coordinates. */
export function forEachCell<T>(
  grid: Grid<T>,
  iteratee: (value: T, point: Point, grid: Grid<T>) => void
): void {
  grid.forEach((row, rowIndex) => {
    row.forEach((cell, colIndex) => {
      iteratee(cell, { row: rowIndex, col: colIndex }, grid);
    });
  });
}

/**
 * Finds the first coordinate that satisfies the provided predicate.
 * Useful for locating special characters such as the starting guard marker from day 6.
 */
export function findFirst<T>(
  grid: Grid<T>,
  predicate: (value: T, point: Point) => boolean
): Point | null {
  for (let row = 0; row < grid.length; row++) {
    for (let col = 0; col < grid[row].length; col++) {
      if (predicate(grid[row][col], { row, col })) {
        return { row, col };
      }
    }
  }
  return null;
}

/**
 * Converts a grid back to plain text. Matches the serialization logic from 2024 day 6.
 */
export function gridToString<T>(grid: Grid<T>, separator = ""): string {
  return grid.map((row) => row.map(String).join(separator)).join("\n");
}

/** Counts how many cells satisfy the predicate (for example, visited markers). */
export function countCells<T>(
  grid: Grid<T>,
  predicate: (value: T, point: Point) => boolean
): number {
  let count = 0;
  forEachCell(grid, (value, point) => {
    if (predicate(value, point)) {
      count++;
    }
  });
  return count;
}

/** Counts how many neighboring cells satisfy the predicate around a given point. */
export function checkAround<T>(
  grid: Grid<T>,
  center: Point,
  offsets: Point[],
  predicate: (value: T, point: Point) => boolean
): number {
  return offsets.reduce((acc, offset) => {
    const neighbor = {
      row: center.row + offset.row,
      col: center.col + offset.col,
    };
    if (!inBounds(grid, neighbor)) {
      return acc;
    }
    return predicate(grid[neighbor.row][neighbor.col], neighbor)
      ? acc + 1
      : acc;
  }, 0);
}

/**
 * Checks whether a word can be read starting at a point while moving in a fixed direction.
 * Direct extraction of the checkWord helper from 2024 day 4.
 */
export function matchesWordFrom(
  grid: Grid<string>,
  word: string,
  start: Point,
  direction: Point
): boolean {
  for (let i = 0; i < word.length; i++) {
    const row = start.row + i * direction.row;
    const col = start.col + i * direction.col;
    if (!inBounds(grid, { row, col }) || grid[row][col] !== word[i]) {
      return false;
    }
  }
  return true;
}

/** Counts how many times a word appears across the grid using the supplied directions. */
export function countWordOccurrences(
  grid: Grid<string>,
  word: string,
  directions: Point[] = OCTO_DIRECTIONS
): number {
  let matches = 0;
  forEachCell(grid, (value, point) => {
    if (value !== word[0]) {
      return;
    }
    directions.forEach((direction) => {
      if (matchesWordFrom(grid, word, point, direction)) {
        matches++;
      }
    });
  });
  return matches;
}

/**
 * Counts diagonal cross patterns ("X" shapes) where the diagonals spell one of the accepted pairs.
 * This is the reusable form of the Advent of Code 2024 day 4 part 2 helper.
 */
export function countDiagonalCrosses(
  grid: Grid<string>,
  centerChar = "A",
  acceptedPairs: [string, string][] = [
    ["M", "S"],
    ["S", "M"],
  ]
): number {
  if (grid.length < 3 || grid[0]?.length < 3) {
    return 0;
  }

  let matches = 0;
  const pairSet = new Set(acceptedPairs.map((pair) => pair.join("")));

  for (let row = 1; row < grid.length - 1; row++) {
    for (let col = 1; col < grid[row].length - 1; col++) {
      if (grid[row][col] !== centerChar) {
        continue;
      }

      const tlbr = grid[row - 1][col - 1] + grid[row + 1][col + 1];
      const trbl = grid[row - 1][col + 1] + grid[row + 1][col - 1];

      if (pairSet.has(tlbr) && pairSet.has(trbl)) {
        matches++;
      }
    }
  }

  return matches;
}

/** Returns the point reached after walking a number of steps in the given cardinal direction. */
export function step(
  point: Point,
  direction: CardinalDirection,
  steps = 1
): Point {
  const delta = CARDINAL_STEPS[direction];
  return {
    row: point.row + delta.row * steps,
    col: point.col + delta.col * steps,
  };
}

/** Rotates a cardinal direction 90 degrees to the right (clockwise). */
export function turnRight(direction: CardinalDirection): CardinalDirection {
  const order: CardinalDirection[] = ["n", "e", "s", "w"];
  const index = order.indexOf(direction);
  return order[(index + 1) % order.length];
}
