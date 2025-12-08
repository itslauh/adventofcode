import { ReadFile } from "../../helpers";

type Input = any;
const input = ReadFile(__dirname + "/dataset.txt");
const data: Input[] = input.split(",").map((e) => {
  return {
    // Fill in here
  } as unknown as Input;
});
function part1(data: Input[]) {}
function part2(data: Input[]) {
  return "Did not complete yet";
}
console.time("Part 1 Time");
console.log("Part 1:", part1(data));
console.timeEnd("Part 1 Time");

console.time("Part 2 Time");
console.log("Part 2:", part2(data));
console.timeEnd("Part 2 Time");
