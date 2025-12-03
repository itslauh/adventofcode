import * as fs from "fs";

type Line = {
  value: number;
  nums: number[];
};

const input = fs.readFileSync(__dirname + "/dataset.txt", "utf-8").split("\n");
const arr: Line[] = parse(input);

function parse(arr: string[]): Line[] {
  return arr.map((e) => {
    const splitted = e.replace(":", "").split(" ").map(Number);
    console.log(splitted);
    const sum = splitted[0];
    const numbers = splitted.slice(1);
    return { value: sum, nums: numbers };
  });
}
console.log(arr);
