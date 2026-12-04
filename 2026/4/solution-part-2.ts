import * as fs from "fs";

const argv = process.argv.slice(2);
const inputFileName = argv[0] || "example.in";
const input = fs.readFileSync(`${__dirname}/${inputFileName}`, "utf-8");
const inputLines = input.split("\n");

enum Color {
  Red = "r",
  Orange = "o",
  Yellow = "y",
  Green = "g",
  Blue = "b",
  Violet = "v",
}

const UnknownColor = "?";

function readInput(input: string[]): string {
  return input.map((line) => line.trim()).join("");
}

function calculateTotalInstructions(input: string[]): number {
  // return calculateInstructions(input[3]);
  return input.reduce((total, line, index) => {
    const instructions = calculateInstructions(line);
    console.log(`Line ${index + 1}: ${line} -> ${instructions}`);

    return total + instructions;
  }, 0);
}

function calculateInstructions(line: string): number {
  // console.log(`Line: ${line}`);

  for (let i = 1; i <= line.length; i++) {
    let isValid = true;
    let pattern = line.slice(0, i);
    // console.log(`Pattern: ${pattern}`);

    // Iterate over the line and check if the pattern is valid
    for (let j = i; j < line.length; j++) {
      const currentPatternColor = pattern[j % i];
      const currentColor = line[j];
      // console.log(
      //   `Checking ${currentColor} against ${currentPatternColor}, index ${j}`,
      // );

      // Both match, we're good to go
      if (currentPatternColor === currentColor) {
        // console.log(` > Both match, we're good to go`);
        continue;
      }

      // If the pattern color is unknown, we should swap it with the current color
      if (currentPatternColor === UnknownColor) {
        pattern =
          pattern.slice(0, j % i) + currentColor + pattern.slice((j % i) + 1);
        // console.log(
        //   ` > Pattern color is unknown, swapping it with the current color: ${pattern}`,
        // );
        continue;
      }

      // If the current color is unknown, we're good to proceed
      if (currentColor === UnknownColor) {
        // console.log(` > Current color is unknown, we're good to proceed`);
        continue;
      }

      // console.log(
      //   ` > Pattern color is not unknown and the current color is not unknown, we're done, invalidating the pattern`,
      // );
      // If the pattern color is not unknown and the current color is not unknown, we're done
      isValid = false;
      break;
    }

    if (isValid) {
      // console.log(` > Pattern is valid, returning ${i}`);
      return i;
    }
  }

  return 0;
}

// Enough helpers, let's solve the problem
// ----------------------------------------

const parsedInput = readInput(inputLines);
const totalInstructions = calculateInstructions(parsedInput);
console.log(totalInstructions);
