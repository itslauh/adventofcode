import fs from "fs";
import { ReadFile } from "../../helpers/file";
import {
  checkAround,
  forEachCell,
  Grid,
  gridToString,
  OCTO_DIRECTIONS,
  parseGrid,
} from "../../helpers/grid";

type Input = Grid<string>;
const test = false;

const input = ReadFile(__dirname + (test ? "/tempdata.txt" : "/dataset.txt"));
const data: Input = parseGrid(input);
function part1(data: Input) {
  const workingGrid = data.map((row) => [...row]);
  let hits = 0;

  forEachCell(data, (value, point) => {
    if (value !== "@") return;
    const around = checkAround(
      data,
      point,
      OCTO_DIRECTIONS,
      (char: string) => char === "@"
    );
    if (around < 4) {
      hits++;
      workingGrid[point.row][point.col] = "X";
    }
  });

  const gridText = gridToString(workingGrid);
  fs.writeFileSync(__dirname + "/output.txt", gridText, "utf8");

  return hits;
}
function part2(data: Input) {
  const workingGrid = data.map((row) => [...row]);
  let totalRemoved = 0;

  while (true) {
    const removable: { row: number; col: number }[] = [];

    forEachCell(workingGrid, (value, point) => {
      if (value !== "@") return;
      const around = checkAround(
        workingGrid,
        point,
        OCTO_DIRECTIONS,
        (char: string) => char === "@"
      );
      if (around < 4) {
        removable.push(point);
      }
    });

    if (removable.length === 0) {
      break;
    }

    removable.forEach(({ row, col }) => {
      workingGrid[row][col] = ".";
    });

    totalRemoved += removable.length;
  }

  const gridText = gridToString(workingGrid);
  fs.writeFileSync(__dirname + "/output-part2.txt", gridText, "utf8");

  return totalRemoved;
}
console.time("Part 1 Time");
const part1result = part1(data);
console.log("Part 1:", part1result);
if (test) {
  const part1test = 13;
  console.log("Check: ", part1result == part1test);
}
console.timeEnd("Part 1 Time");

console.time("Part 2 Time");
const part2result = part2(data);
console.log("Part 2: ", part2result);
if (test) {
  const part2Test = 43;
  console.log("Check: ", part2result == part2Test);
}
console.timeEnd("Part 2 Time");
