import * as fs from "fs";

const argv = process.argv.slice(2);
const inputFileName = argv[0] || "example.in";
const input = fs.readFileSync(`${__dirname}/${inputFileName}`, "utf-8");
const inputLines = input.split("\n");

enum Operation {
  Append = "+",
  Multiply = "*",
  Divide = "/",
  Replace = "->",
  Oct = "oct",
  Backspace = "bksp",
}

class Button {
  value: number;
  operation: Operation;
  replaceValue?: number;
  raw: string;

  constructor(
    raw: string,
    value: number,
    operation: Operation,
    replaceValue?: number,
  ) {
    this.value = value;
    this.operation = operation;
    this.replaceValue = replaceValue;
    this.raw = raw;
  }

  applyOperation(current: number): number {
    switch (this.operation) {
      case Operation.Append:
        return Number(`${current}${this.value}`);
      case Operation.Multiply:
        return current * this.value;
      case Operation.Divide:
        return Math.floor(current / this.value);
      case Operation.Replace:
        return Number(
          `${current}`.replaceAll(`${this.value}`, `${this.replaceValue}`),
        );
      case Operation.Oct:
        return Number(current.toString(8));
      case Operation.Backspace:
        return Number(`${current}`.slice(0, -1));
      default:
        return current;
    }
  }
}

function readInput(input: string[]): Button[] {
  return input[0].split(" ").map((input) => {
    return parseInput(input);
  });
}

function parseInput(input: string): Button {
  // Trim brackets
  let parser = input.replace(/^\[|\]$/g, "");

  if (parser.indexOf(Operation.Backspace) !== -1) {
    return new Button(input, 0, Operation.Backspace, undefined);
  }

  if (parser.indexOf(Operation.Oct) !== -1) {
    return new Button(input, 0, Operation.Oct, undefined);
  }

  if (parser.indexOf(Operation.Multiply) !== -1) {
    parser = parser.replace(Operation.Multiply, "");
    return new Button(input, Number(parser), Operation.Multiply, undefined);
  }

  if (parser.indexOf(Operation.Divide) !== -1) {
    parser = parser.replace(Operation.Divide, "");
    return new Button(input, Number(parser), Operation.Divide, undefined);
  }

  if (parser.indexOf(Operation.Replace) !== -1) {
    const parts = parser.split(Operation.Replace);
    const value = Number(parts[0].trim());
    const replaceValue = Number(parts[1].trim());
    return new Button(input, value, Operation.Replace, replaceValue);
  }

  return new Button(input, Number(parser), Operation.Append, undefined);
}

function calculate(instructions: Button[]): number {
  let result = 0;

  const combinations: Button[][] = [];

  // Generate all possible combinations of 3 button presses
  for (let i = 0; i < instructions.length; i++) {
    for (let j = 0; j < instructions.length; j++) {
      for (let k = 0; k < instructions.length; k++) {
        combinations.push([instructions[i], instructions[j], instructions[k]]);
      }
    }
  }

  const results: Set<number> = new Set(combinations.map(calculateCombination));

  return [...results.values()].reduce((a: number, b: number) => a + b, 0);
}

function calculateCombination(combination: Button[]): number {
  let result = 0;

  for (const button of combination) {
    // console.log(
    //   `Applying ${button.operation} with value ${button.value} on ${result}`,
    // );
    result = button.applyOperation(result);
    // console.log(` -> Result after operation: ${result}`);
  }

  // console.log(
  //   `Result for combination ${combination
  //     .map((b) => b.raw)
  //     .join(", ")}: ${result}`,
  // );

  return result;
}

// Enough helpers, let's solve the problem
// ----------------------------------------

const instructions = readInput(inputLines);
const result = calculate(instructions);
console.log(result);
