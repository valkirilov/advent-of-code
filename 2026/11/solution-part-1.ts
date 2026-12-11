import * as fs from "fs";

const argv = process.argv.slice(2);
const inputFileName = argv[0] || "example.in";
const input = fs.readFileSync(`${__dirname}/${inputFileName}`, "utf-8");
const inputLines = input.split("\n");

class Instruction {
  leftSide: number;
  rightSide: number;
  operator: string;
  conditionValue?: number;
  conditionOperator?: string;

  constructor(line: string) {
    line = line.replace("acc = ", "");
    const [eqation, condition] = line.split(" if ");

    const [leftSide, operator, rightSide] = eqation.split(" ");
    this.leftSide = parseInt(leftSide);
    this.operator = operator;
    this.rightSide = parseInt(rightSide);

    if (condition) {
      const [conditionValueLeft, conditionOperator, conditionValueRight] =
        condition.split(" ");
      this.conditionOperator = conditionOperator;
      this.conditionValue =
        conditionValueLeft === "acc"
          ? parseInt(conditionValueRight)
          : parseInt(conditionValueLeft);
    }
  }

  execute(accumulator: number): number {
    if (this.conditionOperator && this.conditionValue) {
      if (
        (this.conditionOperator === "<" && accumulator > this.conditionValue) ||
        (this.conditionOperator === ">" && accumulator < this.conditionValue)
      ) {
        console.log(` > ${accumulator}: ${this.toString(accumulator)} skipped`);
        return accumulator;
      }
    }

    if (Number.isNaN(this.leftSide)) {
      if (this.operator === "+") {
        const result = accumulator + this.rightSide;
        console.log(
          ` + ${accumulator}: ${this.toString(accumulator)} = ${result} (1)`,
        );
        return result;
      }

      const result = accumulator - this.rightSide;
      console.log(
        ` - ${accumulator}: ${this.toString(accumulator)} = ${result} (2)`,
      );
      return result;
    }

    if (this.operator === "+") {
      const result = this.leftSide + accumulator;
      console.log(
        ` + ${accumulator}: ${this.toString(accumulator)} ${result} (3)`,
      );
      return result;
    }

    const result = this.leftSide - accumulator;
    console.log(
      ` - ${accumulator}: ${this.toString(accumulator)} = ${result} (4)`,
    );
    return result;
  }

  toString(accumulator?: number): string {
    const leftSide = Number.isNaN(this.leftSide) ? accumulator : this.leftSide;
    const rightSide = Number.isNaN(this.rightSide)
      ? accumulator
      : this.rightSide;
    const condition = this.conditionOperator
      ? `if ${this.conditionOperator} ${this.conditionValue}`
      : "";

    return `${leftSide} ${this.operator} ${rightSide} ${condition}`;
  }
}

function readInput(input: string[]): Instruction[] {
  return input.map((line) => new Instruction(line));
}

function compute(instructions: Instruction[], initialValue: number): number {
  let accumulator = initialValue;
  for (const instruction of instructions) {
    // console.log(
    //   `${accumulator} ${instruction.toString()} ${instruction.execute(
    //     accumulator,
    //   )}`,
    // );
    accumulator = instruction.execute(accumulator);
  }

  return accumulator;
}

// Enough helpers, let's solve the problem
// ----------------------------------------

const instructions = readInput(inputLines);
const accumulator = compute(instructions, 2026);
console.log(accumulator);
