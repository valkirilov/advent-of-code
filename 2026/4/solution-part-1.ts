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

const CACHE = new Map<string, number>();

const UnknownColor = "?";

function readInput(input: string[]): string[] {
  return input.map((line) => line.trim());
}

function calculateTotalInstructions(input: string[]): number {
  // return calculateInstructions(input[5]);
  return input.reduce((total, line, index) => {
    if (CACHE.has(line)) {
      return total + CACHE.get(line)!;
    }

    const instructions = calculateInstructions(line);
    console.log(`Line ${index + 1}: ${line} -> ${instructions}`);

    CACHE.set(line, instructions);

    return total + instructions;
  }, 0);
}

function calculateInstructions(line: string): number {
  let minInstructions = Infinity;

  // console.log(`Line: ${line}`);
  const variations = getAllBarcodeVariations(line);

  // console.log(`Variations: ${variations}`);

  for (let i = 1; i <= line.length; i++) {
    for (const variation of variations) {
      if (isPattern(variation, i)) {
        minInstructions = Math.min(minInstructions, i);

        // console.log(`Min instructions: ${variation}`);
      }
    }
  }

  return minInstructions;
}

function getAllBarcodeVariations(line: string): string[] {
  let variations = [line];

  // let iterations = 0;

  while (variations.some((variation) => !isLineValid(variation))) {
    // console.log(`Variations: ${variations}`);
    // console.log(`Variations length: ${variations.length}`);
    let variation = variations.shift();

    // console.log(`Variation: ${variation}`);
    if (!variation) {
      break;
    }

    let isNewVariationAdded = false;
    for (let i = 0; i <= variation.length; i++) {
      if (variation[i] === UnknownColor) {
        // console.log(` > Unknown color at position ${i}`);
        for (const color of Object.values(Color)) {
          const newVariation =
            variation.slice(0, i) + color + line.slice(i + 1);
          // console.log(` > New variation: ${newVariation}`);
          variations.push(newVariation);
          isNewVariationAdded = true;
        }
        break;
      }
    }

    if (!isNewVariationAdded) {
      variations.push(variation);
    }

    // iterations++;
    // if (iterations > 2) {
    //   break;
    // }
  }

  return variations;
}

function isLineValid(line: string): boolean {
  return line.indexOf(UnknownColor) === -1;
}

function isPattern(line: string, length: number): boolean {
  const pattern = line.slice(0, length);

  for (let i = length; i < line.length; i++) {
    if (line[i] !== pattern[i % pattern.length]) {
      return false;
    }
  }

  return true;
}

// Enough helpers, let's solve the problem
// ----------------------------------------

const parsedInput = readInput(inputLines);
const totalInstructions = calculateTotalInstructions(parsedInput);
console.log(totalInstructions);
