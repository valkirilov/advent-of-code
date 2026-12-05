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

const CACHE = new Map<string, number>();
const CACHE_2 = new Map<string, number>();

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
  const options = new Set<number>();
  let sum = 0;

  const queue: { value: number; combination: Button }[] = [];

  // Initialize the queue with each button as a starting point
  for (const button of instructions.filter(
    (b) => b.operation === Operation.Append,
  )) {
    queue.push({ value: button.applyOperation(0), combination: button });
  }

  while (queue.length > 0) {
    const { value, combination } = queue.shift()!;

    const currentButton = combination;
    const cacheKey = `${value}:${currentButton.raw}`;

    let result;
    if (CACHE_2.has(cacheKey)) {
      result = CACHE_2.get(cacheKey)!;
    } else {
      result = currentButton.applyOperation(value);
      CACHE_2.set(cacheKey, result);

      // console.log(`Cached result for key ${cacheKey}: ${result}`);
    }

    // console.log(
    //   `Current value: ${value}, Current button: ${currentButton.raw}, Result: ${result}`,
    // );

    // const result = calculateCombination(value, combination);
    // console.log(
    //   `Combination: ${combination
    //     .map((b) => b.raw)
    //     .join(", ")} => Result: ${result}`,
    // );
    if (result >= 10000) {
      continue;
    }

    if (options.has(result)) {
      continue;
    }

    options.add(result);
    sum += result;

    // console.log(`New option added: ${result}; sum: ${sum}`);

    for (const button of instructions) {
      if (result === 0) {
        if (button.operation !== Operation.Append) {
          continue;
        }
      }

      // console.log(
      //   `Pushing new combination: ${button.raw}`,
      // );

      queue.push({
        value: result,
        combination: button,
      });
    }

    // console.log(`Final sum: ${sum}`);
  }

  return sum;
}

function calculateCombination(value: number, combination: Button[]): number {
  let result = value;

  for (const button of combination) {
    const cacheKey = `${result}:${combination.map((b) => b.raw).join(",")}`;
    if (CACHE.has(cacheKey)) {
      result = CACHE.get(cacheKey)!;
      continue;
    }

    result = button.applyOperation(result);

    CACHE.set(cacheKey, result);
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

// 8949821
// 1250122
// 4946017
// 10925073
// 35332647
