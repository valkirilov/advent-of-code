import * as fs from "fs";

const argv = process.argv.slice(2);
const inputFileName = argv[0] || "example.in";
const input = fs.readFileSync(`${__dirname}/${inputFileName}`, "utf-8");
const inputLines = input.split("\n");

function readInput(input: string[]): {
  seed: string;
  start: number;
  length: number;
} {
  let seed = "";
  let start = 0;
  let length = 0;

  for (const line of input) {
    if (line.startsWith("Seed: ")) {
      seed = line.slice(6);
    } else if (line.startsWith("Password start: ")) {
      start = parseInt(line.slice(15));
    } else if (line.startsWith("Password length: ")) {
      length = parseInt(line.slice(17));
    }
  }

  return { seed, start, length };
}

function generatePassword(seed: string, start: number, length: number): string {
  let password = seed;

  let size = 1;
  while (true) {
    password += generateNextPassword(password, size);
    size++;

    if (password.length >= start + length) {
      break;
    }
  }

  return password.slice(start - 1, start + length - 1);
}

function generateNextPassword(password: string, size: number): string {
  const nextPassword = password
    .slice(size - 1, size + size - 1)
    .split("")
    .reverse()
    .join("");

  // console.log(`Step ${size}: ${password} ${nextPassword}`);

  return nextPassword;
}

// Enough helpers, let's solve the problem
// ----------------------------------------

const parsedInput = readInput(inputLines);
const password = generatePassword(
  parsedInput.seed,
  parsedInput.start,
  parsedInput.length,
);
console.log(password);
