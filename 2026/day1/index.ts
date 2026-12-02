import { ReadFile } from "../../helpers/file";

type Input = number;
const input = ReadFile(__dirname + "/dataset.txt");
const data: Input[] = input.split("\n").map((e) => {
  return +e as unknown as Input;
});
function part1(data: Input[]) {
  const map = data.reduce(
    (acc, e) => acc.set(e, (acc.get(e) || 0) + 1),
    new Map(),
  );
  const firstThree = map
    .entries()
    .toArray()
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map((e) => e[0]);

  return firstThree.reduce((res, currItem) => (res *= currItem));
}
function part2(data: Input[]) {
  data.pop();
  const map = data.reduce(
    (acc, e) => acc.set(e, (acc.get(e) || 0) + 1),
    new Map(),
  );
  const firstThree = map
    .entries()
    .toArray()
    .sort((a, b) => a[1] - b[1])
    .slice(0, 3)
    .map((e) => e[0]);
  console.log(firstThree);
  return firstThree.reduce((res, currItem) => (res *= currItem));
}
console.time("Part 1 Time");
console.log("Part 1:", part1(data));
console.timeEnd("Part 1 Time");

console.time("Part 2 Time");
console.log("Part 2:", part2(data));
console.timeEnd("Part 2 Time");
