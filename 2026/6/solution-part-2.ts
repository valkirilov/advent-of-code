import * as fs from "fs";

const argv = process.argv.slice(2);
const inputFileName = argv[0] || "example.in";
const input = fs.readFileSync(`${__dirname}/${inputFileName}`, "utf-8");
const inputLines = input.split("\n");

// Example coordinates for 1, 2, and 3 in the square
// const ONE_COORDS = [11, 20];
// const TWO_COORDS = [10, 22];
// const THREE_COORDS = [12, 20];
// const SPECIAL_NUMBER = 7;

// Puzzle coordinates for 1, 2, and 3 in the square
const ONE_COORDS = [47, 30];
const TWO_COORDS = [29, 59];
const THREE_COORDS = [56, 35];
const SPECIAL_NUMBER = 2026;

function readInput(input: string[]): Map<number, number[]> {
  const points = new Map<number, number[]>();

  for (const line of input) {
    const [key, values] = line.split("-");
    points.set(Number(key), values.split(",").map(Number));
  }

  return points;
}

function fillLinks(points: Map<number, number[]>): Map<number, number[]> {
  const allLinks = new Map<number, number[]>();

  // Fill in all links for each point, including reverse links
  for (const [key, values] of points.entries()) {
    const allValues = [...values];

    for (const [innerKey, innerValues] of points.entries()) {
      if (innerValues.includes(key)) {
        allValues.push(innerKey);
      }
    }

    allLinks.set(key, allValues);
  }

  // Fill all points, in case they don't exist in the original map
  for (const [key, values] of points.entries()) {
    for (const value of values) {
      if (!allLinks.has(value)) {
        allLinks.set(value, [key]);
      } else if (!allLinks.get(value)!.includes(key)) {
        allLinks.get(value)!.push(key);
      }
    }
  }

  return allLinks;
}

function findCorners(points: Map<number, number[]>): Map<number, number[]> {
  const corners = new Map<number, number[]>();

  for (const [key, values] of points.entries()) {
    if (values.length === 2) {
      corners.set(key, values);
    }
  }

  return corners;
}

function findEdges(points: Map<number, number[]>): Map<number, number[]> {
  const edges = new Map<number, number[]>();

  for (const [key, values] of points.entries()) {
    if (values.length === 3) {
      edges.set(key, values);
    }
  }

  return edges;
}

function findInnerPoints(points: Map<number, number[]>): Map<number, number[]> {
  const innerPoints = new Map<number, number[]>();

  for (const [key, values] of points.entries()) {
    if (values.length === 4) {
      innerPoints.set(key, values);
    }
  }

  return innerPoints;
}

function determineSquareSize(edges: Map<number, number[]>): number {
  return edges.size / 4 + 2;
}

function buildSquare(
  square: number[][],
  points: Map<number, number[]>,
  corners: Map<number, number[]>,
  edges: Map<number, number[]>,
  innerPoints: Map<number, number[]>,
): number[][] {
  let current;
  for (let y = 0; y < square.length; y++) {
    for (let x = 0; x < square[y].length; x++) {
      if (x == 0 && y == 0) {
        // Place the first corner at the top-left position of the square and remove it from the corners map
        const corner = Array.from(corners.keys())[0];
        square[y][x] = corner;
        current = corner;
        corners.delete(corner);
      } else if (x == square.length - 1 && y == 0) {
        // Place the second corner at the top-right position of the square, based on the left square and remove it from the corners map
        const leftLinks = points.get(square[y][x - 1])!;
        const corner = Array.from(corners.keys()).find((key) =>
          leftLinks.includes(key),
        )!;

        square[y][x] = corner;
        current = corner;
        corners.delete(corner);
      } else if (x == 0 && y == square.length - 1) {
        // Place the third corner at the bottom-left position of the square, based on the top square and remove it from the corners map
        const topLinks = points.get(square[y - 1][x])!;
        const corner = Array.from(corners.keys()).find((key) =>
          topLinks.includes(key),
        )!;

        square[y][x] = corner;
        current = corner;
        corners.delete(corner);
      } else if (x == square.length - 1 && y == square.length - 1) {
        // Place the last corner at the bottom-right position
        const corner = Array.from(corners.keys())[0];
        square[y][x] = corner;
        current = corner;
        corners.delete(corner);
      } else if (y == 0) {
        // Place an edge at the top row, based on the left square
        const leftLinks = points.get(square[y][x - 1])!;
        const edge = Array.from(edges.keys()).find((key) =>
          leftLinks.includes(key),
        )!;

        square[y][x] = edge;
        current = edge;
        edges.delete(edge);
      } else if (x == 0) {
        // Place an edge at the left column, based on the top square
        const topLinks = points.get(square[y - 1][x])!;
        const edge = Array.from(edges.keys()).find((key) =>
          topLinks.includes(key),
        )!;

        square[y][x] = edge;
        current = edge;
        edges.delete(edge);
      } else if (y == square.length - 1) {
        // Place an edge at the bottom row, based on the left square
        const leftLinks = points.get(square[y][x - 1])!;
        const edge = Array.from(edges.keys()).find((key) =>
          leftLinks.includes(key),
        )!;

        square[y][x] = edge;
        current = edge;
        edges.delete(edge);
      } else if (x == square.length - 1) {
        // Place an edge at the right column, based on the top square
        const topLinks = points.get(square[y - 1][x])!;
        const edge = Array.from(edges.keys()).find((key) =>
          topLinks.includes(key),
        )!;

        square[y][x] = edge;
        current = edge;
        edges.delete(edge);
      } else {
        // Place an inner point, based on the top and left squares
        const topLinks = points.get(square[y - 1][x])!;
        const leftLinks = points.get(square[y][x - 1])!;
        const inner = Array.from(innerPoints.keys()).find(
          (key) => topLinks.includes(key) && leftLinks.includes(key),
        )!;

        square[y][x] = inner;
        current = inner;
        innerPoints.delete(inner);
      }

      // printSquare(square);
    }
  }

  return square;
}

function findMiddle(square: number[][]): number {
  const squareSize = square.length;
  const middleIndex = Math.floor(squareSize / 2);

  return square[middleIndex][middleIndex];
}

function printSquare(square: number[][]): void {
  for (const row of square) {
    console.log(row.join(" "));
  }
  console.log("");
}

function isCorrectSquareOrientation(square: number[][]): {
  result: boolean;
  offset: [number, number];
} {
  // Find 1 in the square
  const onePosition = findInSquare(square, 1);
  const oneYOffset = ONE_COORDS[0] - onePosition![0];
  const oneXOffset = ONE_COORDS[1] - onePosition![1];

  const twoPosition = findInSquare(square, 2);
  const twoYOffset = twoPosition![0] + oneYOffset;
  const twoXOffset = twoPosition![1] + oneXOffset;

  const threePosition = findInSquare(square, 3);
  const threeYOffset = threePosition![0] + oneYOffset;
  const threeXOffset = threePosition![1] + oneXOffset;

  if (
    twoYOffset === TWO_COORDS[0] &&
    twoXOffset === TWO_COORDS[1] &&
    threeYOffset === THREE_COORDS[0] &&
    threeXOffset === THREE_COORDS[1]
  ) {
    return { result: true, offset: [oneYOffset, oneXOffset] };
  }

  return { result: false, offset: [oneYOffset, oneXOffset] };
}

function findInSquare(
  square: number[][],
  value: number,
): [number, number] | null {
  for (let y = 0; y < square.length; y++) {
    for (let x = 0; x < square.length; x++) {
      if (square[y][x] === value) {
        return [y, x];
      }
    }
  }
  return null;
}

function findCorrectOrientation(square: number[][]) {
  let i = 0;
  while (!isCorrectSquareOrientation(square).result) {
    // Rotate the square 90 degrees clockwise
    i++;

    if (i % 4 === 0) {
      square = flipSquare(square);
    }

    square = rotateSquare(square);

    if (i >= 30) {
      throw new Error("Unable to find correct orientation after 8 attempts");
    }
  }

  // Find 2026 in the correctly oriented square
  const position = findInSquare(square, SPECIAL_NUMBER);
  const offset = isCorrectSquareOrientation(square).offset;
  const correctedPosition: [number, number] = [
    position![0] + offset[0],
    position![1] + offset[1],
  ];
  console.log(
    `Corrected position of ${SPECIAL_NUMBER}: ${correctedPosition[0]},${correctedPosition[1]}`,
  );
}

function rotateSquare(square: number[][]): number[][] {
  const newSquare: number[][] = Array.from({ length: square.length }, () =>
    Array(square.length).fill(0),
  );

  for (let y = 0; y < square.length; y++) {
    for (let x = 0; x < square.length; x++) {
      newSquare[x][square.length - 1 - y] = square[y][x];
    }
  }

  return newSquare;
}

function flipSquare(square: number[][]): number[][] {
  const newSquare: number[][] = Array.from({ length: square.length }, () =>
    Array(square.length).fill(0),
  );

  for (let y = 0; y < square.length; y++) {
    for (let x = 0; x < square.length; x++) {
      newSquare[y][square.length - 1 - x] = square[y][x];
    }
  }

  return newSquare;
}

// Enough helpers, let's solve the problem
// ----------------------------------------

const parsedInput = readInput(inputLines);
const points = fillLinks(parsedInput);
const corners = findCorners(points);
const edges = findEdges(points);
const innerPoints = findInnerPoints(points);
const squareSize = determineSquareSize(edges);

// console.log(parsedInput);
// console.log(points);
// console.log(corners);
// console.log(edges);
// console.log(squareSize);

const square: number[][] = Array.from({ length: squareSize }, () =>
  Array(squareSize).fill(0),
);

buildSquare(square, points, corners, edges, innerPoints);
findCorrectOrientation(square);

// 1644 - too high
