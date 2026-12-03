import * as fs from "fs";

const argv = process.argv.slice(2);
const inputFileName = argv[0] || "example.in";
const input = fs.readFileSync(`${__dirname}/${inputFileName}`, "utf-8");
const inputLines = input.split("\n");

enum Tile {
  Forest = "#",
  Ground = ".",
}

function readInput(input: string[]): Tile[][] {
  return input.map((line) => line.split("").map((char) => char as Tile));
}

function printForest(forest: Tile[][]) {
  forest.forEach((row) => {
    console.log(row.join(""));
  });
}

function findSquares(forest: Tile[][]) {
  let squares = 0;

  for (let y = 0; y < forest.length; y++) {
    for (let x = 0; x < forest[y].length; x++) {
      if (forest[y][x] === Tile.Forest) {
        const a = forest[y][x];
        let b = null;

        let size = 1;
        for (let i = x + size; i < forest[y].length; i++) {
          if (forest[y][i] === Tile.Forest) {
            b = forest[y][i];
            size = i - x;
          } else {
            size++;
            continue;
          }

          if (y + size < forest.length && x + size < forest[y].length) {
            const c = forest[y + size][x];
            const d = forest[y + size][x + size];

            if (
              a === Tile.Forest &&
              b === Tile.Forest &&
              c === Tile.Forest &&
              d === Tile.Forest
            ) {
              squares++;
            }
          }
        }
      }
    }
  }

  for (let y = 0; y < forest.length; y++) {
    for (let x = 0; x < forest[y].length; x++) {
      if (forest[y][x] === Tile.Forest) {
        const a = forest[y][x];

        let b = null;
        for (let j = y + 1; j < forest.length; j++) {
          for (let i = x + 1; i < forest[y].length; i++) {
            if (forest[j][i] === Tile.Forest) {
              b = forest[j][i];

              // Fiind c and d, tilted
              const dx = i - x;
              const dy = j - y;

              if (
                y + dx >= forest.length ||
                x - dy < 0 ||
                j + dx >= forest.length ||
                i - dy < 0
              ) {
                // console.log(
                //   `Out of bounds: ${y + dx}, ${x - dx}, ${j + dx}, ${i - dy}`,
                // );
                continue;
              }

              const c = forest[y + dx][x - dy];
              const d = forest[j + dx][i - dy];

              if (
                a === Tile.Forest &&
                b === Tile.Forest &&
                c === Tile.Forest &&
                d === Tile.Forest
              ) {
                squares++;
              }
            }
          }
        }
      }
    }
  }

  return squares;
}

function findSquare(forest: Tile[][], x: number, y: number, size: number) {
  if (y + size >= forest.length || x + size >= forest[y].length) {
    return 0;
  }

  const a = forest[y][x];
  const b = forest[y + size][x];
  const c = forest[y][x + size];
  const d = forest[y + size][x + size];

  if (
    a === Tile.Forest &&
    b === Tile.Forest &&
    c === Tile.Forest &&
    d === Tile.Forest
  ) {
    // console.log(`Found square at ${x}, ${y} with size ${size}`);
    return 1;
  }

  return 0;
}

// Enough helpers, let's solve the problem
// ----------------------------------------

const parsedInput = readInput(inputLines);
const squares = findSquares(parsedInput);
console.log(squares);
