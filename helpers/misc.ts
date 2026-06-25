export function isEven(num: number) {
  return num % 2 == 1;
}

export function summarizeArray(arr: number[]): number {
  return arr.reduce((partialSum, a) => partialSum + a, 0);
}
export function summarizeArrayMultiply(arr: number[]): number {
  return arr.reduce((partialSum, a) => partialSum * a, 1);
}
