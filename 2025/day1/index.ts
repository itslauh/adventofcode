import fs from "fs";

const input = fs.readFileSync(__dirname + "/dataset.txt", "utf8");
const data: string[] = input.split("\n");

// if true > plus else > minus
const direction = (dir: string) => dir === "R";

function part1(data: string[]) {
  let dialPos = 50;
  let times = 0;
  const DIAL_MAX = 99;

  function rotateDial(dir: string, change: number) {
    const step = direction(dir) ? 1 : -1;

    for (let i = 0; i < change; i++) {
      dialPos += step;

      if (dialPos > DIAL_MAX) {
        dialPos = 0;
      } else if (dialPos < 0) {
        dialPos = DIAL_MAX;
      }

      if (i === change - 1 && dialPos === 0) {
        times += 1;
      }
    }
  }

  data.filter(Boolean).forEach((move) => {
    const dir = move.charAt(0);
    const change = parseInt(move.substring(1), 10);
    rotateDial(dir, change);
  });

  return times;
}
function part2(data: string[]) {
  let dialPos = 50;
  let times = 0;
  const DIAL_MAX = 99;

  function rotateDial(dir: string, change: number) {
    const step = direction(dir) ? 1 : -1;

    for (let i = 0; i < change; i++) {
      dialPos += step;

      if (dialPos > DIAL_MAX) {
        dialPos = 0;
      } else if (dialPos < 0) {
        dialPos = DIAL_MAX;
      }

      if (dialPos === 0) {
        times += 1;
      }
    }
  }

  data.filter(Boolean).forEach((move) => {
    const dir = move.charAt(0);
    const change = parseInt(move.substring(1), 10);
    rotateDial(dir, change);
  });

  return times;
}
console.time("Part 1 Time");
console.log("Part 1:", part1(data));
console.timeEnd("Part 1 Time");

console.time("Part 2 Time");
console.log("Part 2:", part2(data));
console.timeEnd("Part 2 Time");
