import { totalmem } from "os";
import { ReadFile } from "../../helpers/file";
import { summarizeArray, summarizeArrayMultiply } from "../../helpers/misc";

type Input = {
  first: number;
  second: number;
  third: number;
  // fourth: number;
  operation: string;
};

const input = ReadFile(__dirname + "/tempdata.txt");
const splitted: string[][] = input
  .split("\n")
  .map((e) => e.match(/\S+/g) as string[]);

const data: Input[] = splitted[0].map((e, i) => {
  return {
    first: +e,
    second: +splitted[1][i],
    third: +splitted[2][i],
    // fourth: +splitted[3][i],
    operation: splitted[3][i],
  };
});
// function part1(data: Input[]) {
//   let total = 0;
//   data.forEach(({ first, second, third, fourth, operation }) => {
//     switch (operation) {
//       case "+":
//         total += first + second + third + fourth;
//         break;
//       case "*":
//         total += first * second * third * fourth;
//         break;
//     }
//   });
//   return total;
// }
function part2(data: Input[]) {
  let total = 0;
  data.forEach((e) => {
    const { operation } = e;

    const longestDigit = [e.first, e.second, e.third]
      .sort((a, b) => b.toString().length - a.toString().length)[0]
      .toString().length;
    const digits = [];

    for (let col = 0; col < longestDigit; col++) {
      const d = [
        getDigit(e.first, col),
        getDigit(e.second, col),
        getDigit(e.third, col),
      ];

      digits.push(+d.map((v) => v ?? "").join(""));
    }
    console.log(digits);
    let add;
    switch (operation) {
      case "+":
        add = summarizeArray(digits);
        break;
      case "*":
        add = summarizeArrayMultiply(digits);
        break;
    }
    console.log(add);
    total += add || 0;
  });
  return total;
}
// console.time("Part 1 Time");
// console.log("Part 1:", part1(data));
// console.timeEnd("Part 1 Time");

console.time("Part 2 Time");
console.log("Part 2:", part2(data));
console.timeEnd("Part 2 Time");

// Starts at 0
function getDigit(num: number, place: number) {
  const s = num.toString();
  const idx = s.length - 1 - place; // read bottom-up

  if (idx < 0) return null;
  return +s[idx];
}
