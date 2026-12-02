import * as fs from "fs";

const argv = process.argv.slice(2);
const inputFileName = argv[0] || "example.in";
const input = fs.readFileSync(`${__dirname}/${inputFileName}`, "utf-8");
const inputLines = input.split("\n");

enum Waypoint {
  Red = "r",
  Orange = "o",
  Yellow = "y",
  Green = "g",
  Blue = "b",
  Violet = "v",
}

function readInput(input: string[]): string {
  return input.join();
}

function parseInput(input: string[]): Waypoint[] {
  return input[0].split("").map((char) => char as Waypoint);
}

function calculateDistance(start: Waypoint, end: Waypoint): number {
  const order = [
    Waypoint.Red, // 0
    Waypoint.Orange, // 1
    Waypoint.Yellow, // 2
    Waypoint.Green, // 3
    Waypoint.Blue, // 4
    Waypoint.Violet, // 5
  ];
  const startIndex = order.indexOf(start);
  const endIndex = order.indexOf(end);

  // If the end comes after the start in the order, we just take the difference
  if (endIndex > startIndex) {
    return endIndex - startIndex;
  }

  // If the end comes before the start, we go around the cycle
  return 6 - (startIndex - endIndex);
}

function solve(waypoints: Waypoint[]): number {
  let position = Waypoint.Red;

  return waypoints.reduce((total, current, index, arr) => {
    const end = arr[index];
    const distance = calculateDistance(position, end);

    // console.log(`Distance from ${position} to ${end}: ${distance}`);

    position = end;
    return total + distance;
  }, 0);
}

// Enough helpers, let's solve the problem
// ----------------------------------------

const parsedInput = readInput(inputLines);
const waypoints = parseInput(inputLines);
const distance = solve(waypoints);
console.log(distance);
