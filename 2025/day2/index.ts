import { ReadFile } from "../../helpers/file";
import { isEven, summarizeArray } from "../../helpers/misc";

type Input = { start: number; end: number };
const input = ReadFile(__dirname + "/dataset.txt");
const data: Input[] = input.split(",").map((e) => {
  const splitted = e.split("-");
  return {
    start: +splitted[0],
    end: +splitted[1],
  } as unknown as Input;
});
function part1(data: Input[]) {
  const invalidIds: number[] = [];
  data.forEach(({ start, end }) => {
    const [str_start, str_end] = [start.toString(), end.toString()];
    if (str_start.length === str_end.length && !isEven(str_start.length)) {
    }
    for (let i = start; i <= end; i++) {
      const str = i.toString();
      const [first_half, second_half] = [
        str.substring(0, str.length / 2),
        str.substring(str.length / 2),
      ];
      if (first_half === second_half) {
        invalidIds.push(i);
      }
    }
  });
  return summarizeArray(invalidIds);
}
function part2(data: Input[]) {
  const invalidIds: number[] = [];
  data.forEach(({ start, end }) => {
    const [str_start, str_end] = [start.toString(), end.toString()];
    for (let i = start; i <= end; i++) {
      const str_i = i.toString();
      if (str_i.match(/^(\d+)\1+$/)) {
        invalidIds.push(i);
      }
    }
  });
  return summarizeArray(invalidIds);
}
console.time("Part 1 Time");
console.log("Part 1:", part1(data));
console.timeEnd("Part 1 Time");

console.time("Part 2 Time");
console.log("Part 2:", part2(data));
console.timeEnd("Part 2 Time");
