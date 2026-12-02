import { run } from "../../runner/file";

// Set to true to run the cases in testdata.txt instead of dataset.txt
const TEST = true;

type Input = any;

// Turns the raw file text into the data both parts work with
function parse(input: string): Input[] {
  return input.split(",").map((e) => {
    return {
      // Fill in here
    } as unknown as Input;
  });
}

function part1(data: Input[]) {}

function part2(data: Input[]) {
  return "Did not complete yet";
}

run(__dirname, TEST, parse, part1, part2);
