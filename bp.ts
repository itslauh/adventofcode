import { ReadFile } from "./helpers";

const input = ReadFile(__dirname + "/dataset.txt");

const data: string[] = input.split("\n");

function part1(data: string[]) {}
function part2(data: string[]) {
  return "Did not complete yet";
}
console.time("Part 1 Time");
console.log("Part 1:", part1(data));
console.timeEnd("Part 1 Time");

console.time("Part 2 Time");
console.log("Part 2:", part2(data));
console.timeEnd("Part 2 Time");
