import { error } from "console";
import { ReadFile } from "../../helpers/file";

type Input = {
  ranges: { start: number; end: number }[];
  ingredients: number[];
};
const input = ReadFile(__dirname + "/dataset.txt").split("\n\n");
const data: Input = {
  ranges: input[0].split("\n").map((e) => {
    const [start, end] = e.split("-").map(Number);
    return { start, end };
  }),
  ingredients: input[1].split("\n").map(Number),
};

function part1(data: Input) {
  const { ranges, ingredients } = data;
  const fresh = new Set<number>();
  ingredients.forEach((id) => {
    for (const range of ranges) {
      if (range.start <= id && range.end >= id) {
        fresh.add(id);
        break;
      }
    }
  });
  return fresh.size;
}
function part2(data: Input) {
  const tempRange = [...data.ranges].sort((a, b) => a.start - b.start);

  const merged: { start: number; end: number }[] = [];
  let current = tempRange[0];

  for (const next of tempRange.slice(1)) {
    if (next.start <= current.end) {
      current = { start: current.start, end: Math.max(current.end, next.end) };
    } else {
      merged.push(current);
      current = next;
    }
  }
  merged.push(current);
  console.log(merged);
  let totalIds: number = 0;

  merged.forEach((m) => {
    totalIds += m.end - m.start + 1;
  });

  return totalIds;
}
console.time("Part 1 Time");
console.log("Part 1:", part1(data));
console.timeEnd("Part 1 Time");

console.time("Part 2 Time");
console.log("Part 2:", part2(data));
console.timeEnd("Part 2 Time");
