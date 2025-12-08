import { ReadFile } from "../../helpers/file";
import { summarizeArray } from "../../helpers/misc";
type Input = number[];

const input = ReadFile(__dirname + "/dataset.txt");
const data: Input[] = input.split("\n").map((e) => e.split("").map((e) => +e));
function part1(data: Input[]) {
  const batteries: number[] = [];
  data.forEach((arr) => {
    let battery = 0;
    let takenIndex = 0;

    for (let i = 0; i < arr.length - 1; i++) {
      if (arr[i] > battery) {
        battery = arr[i];
        takenIndex = i;
        if (arr[i] === 9) break;
      }
    }

    let tempBatt = 0;
    for (let i = takenIndex + 1; i < arr.length; i++) {
      if (arr[i] > tempBatt) {
        tempBatt = arr[i];
        if (arr[i] === 9) break;
      }
    }

    const combined = battery * 10 + tempBatt;
    batteries.push(combined);
  });
  return summarizeArray(batteries);
}
function part2(data: Input[]) {
  const batteries: number[] = [];
  data.forEach((arr) => {
    const batteryValues: number[] = [];
    const maxBatteries = 12;
    let index = 0;

    for (let batteryIndex = 0; batteryIndex < maxBatteries; batteryIndex++) {
      let maxSize = -1;
      let maxIndex = index;

      const remaining = maxBatteries - batteryIndex;
      const endIndex = Math.min(arr.length - remaining, arr.length - 1);

      if (endIndex < index) {
        batteryValues.push(-1);
        continue;
      }

      for (let i = index; i <= endIndex; i++) {
        if (arr[i] > maxSize) {
          maxSize = arr[i];
          maxIndex = i;
          if (arr[i] === 9) break;
        }
      }

      batteryValues.push(maxSize);
      index = maxIndex + 1;
    }

    batteries.push(+batteryValues.join(""));
  });
  return summarizeArray(batteries);
}
console.time("Part 1 Time");
const part1result = part1(data);
const part1test = 357;
console.log("Part 2: ", part1result);
console.log("Check: ", part1result == part1test);
console.timeEnd("Part 1 Time");

console.time("Part 2 Time");
const part2result = part2(data);
const part2Test = 3121910778619;
console.log("Part 2: ", part2result);
console.log("Check: ", part2result == part2Test);
console.timeEnd("Part 2 Time");
