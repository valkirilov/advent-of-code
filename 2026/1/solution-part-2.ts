import * as fs from "fs";

const argv = process.argv.slice(2);
const inputFileName = argv[0] || "example.in";
const input = fs.readFileSync(`${__dirname}/${inputFileName}`, "utf-8");
const inputLines = input.split("\n");

function readInput(input: string[]): string {
  return input.join();
}

function parseInput(input: string): number[] {
  return input.split(",").map(Number);
}

function groupById(numbers: number[]): Record<number, number> {
  const grouped: Record<number, number> = numbers.reduce(
    (acc: Record<number, number>, num) => {
      if (acc[num] === undefined) {
        acc[num] = 0;
      }
      acc[num]++;
      return acc;
    },
    {},
  );

  return grouped;
}

function sortGroups(groups: Record<number, number>): [number, number][] {
  return Object.entries(groups)
    .map(([key, value]) => [Number(key), value] as [number, number])
    .sort((a, b) => a[1] - b[1]);
}

function solve(numbers: number[]): number {
  const grouped = groupById(numbers);
  const sortedGroups = sortGroups(grouped);

  return sortedGroups[0][0] * sortedGroups[1][0] * sortedGroups[2][0];
}

// Enough helpers, let's solve the problem
// ----------------------------------------

const parsedInput = readInput(inputLines);
const numbers = parseInput(parsedInput);
const result = solve(numbers);
console.log(result);
