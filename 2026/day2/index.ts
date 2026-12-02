import { run } from "../../helpers/runner";

// Set to true to run the cases in testdata.txt instead of dataset.txt
const TEST = false;

enum Waypoint {
  r = "r",
  o = "o",
  y = "y",
  g = "g",
  b = "b",
  v = "v",
}

// The repeating waypoint order the robot moves through
const PATH = Object.values(Waypoint) as Waypoint[];

// Moves one waypoint forward, wrapping from v back to r
function nextStep(current: Waypoint): Waypoint {
  const i = PATH.indexOf(current);
  return PATH[(i + 1) % PATH.length];
}

type Input = string;

// Each character of the program is one target color
function parse(input: string): Input[] {
  return input.split("");
}

function part1(data: Input[]) {
  let currentStep = Waypoint.r;
  let steps = 0;
  data.forEach((nextTarget) => {
    do {
      currentStep = nextStep(currentStep);
      steps++;
    } while (currentStep.toString() != nextTarget);
  });
  return steps;
}

function part2(data: Input[]) {
  const counts = Object.fromEntries(PATH.map((ch) => [ch, 0]));
  for (const ch of data) counts[ch]++;
  let stepString = "";
  ["o", "y", "g", "b", "v", "r"].reverse().forEach((e) => {
    stepString += e.repeat(counts[e]);
  });
  return part1(stepString.split(""));
}

run(__dirname, TEST, parse, part1, part2);
