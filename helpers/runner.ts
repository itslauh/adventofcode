import fs from "fs";
import { ReadFile } from "./file";

// Splits a test file into separate cases on lines containing only "---"
function splitCases(text: string): string[] {
  return (
    text
      // \s* also catches a CRLF \r after the separator
      .split(/^---\s*$/m)
      // Strip only the newlines next to the separator, so leading spaces in a case survive
      .map((c) => c.replace(/^\r?\n|\r?\n$/g, ""))
      // Ignore empty cases, e.g. from a trailing separator
      .filter((c) => c.length > 0)
  );
}

// Returns the input(s) for one part: the real dataset, or that part's test cases
export function loadInputs(
  dir: string,
  useTest: boolean,
  part: 1 | 2,
): string[] {
  if (!useTest) return [ReadFile(dir + "/dataset.txt")];

  // Part 2 uses testdata2.txt when it exists, otherwise the shared testdata.txt
  const part2File = dir + "/testdata2.txt";
  const file =
    part === 2 && fs.existsSync(part2File) ? part2File : dir + "/testdata.txt";

  return splitCases(ReadFile(file));
}

// Times a single run and logs its result
function timed(label: string, fn: () => unknown) {
  console.time(`${label} Time`);
  console.log(`${label}:`, fn());
  console.timeEnd(`${label} Time`);
}

// Runs one part on each of its inputs; test cases get a "Test n" prefix
function runPart<T>(
  dir: string,
  useTest: boolean,
  part: 1 | 2,
  parse: (raw: string) => T,
  solve: (data: T) => unknown,
) {
  loadInputs(dir, useTest, part).forEach((raw, i) => {
    const prefix = useTest ? `Test ${i + 1} ` : "";
    timed(`${prefix}Part ${part}`, () => solve(parse(raw)));
  });
}

// Runs both parts; each part loads its own inputs, so test case counts can differ
export function run<T>(
  dir: string,
  useTest: boolean,
  parse: (raw: string) => T,
  part1: (data: T) => unknown,
  part2: (data: T) => unknown,
) {
  runPart(dir, useTest, 1, parse, part1);
  runPart(dir, useTest, 2, parse, part2);
}
