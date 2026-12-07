import * as fs from "fs";

const argv = process.argv.slice(2);
const inputFileName = argv[0] || "example.in";
const input = fs.readFileSync(`${__dirname}/${inputFileName}`, "utf-8");
const inputLines = input.split("\n");

class Point {
  label: string;
  x?: number;
  y?: number;
  relativeTo?: string;
  relativeToPoint?: string;

  constructor(
    label: string,
    x?: number,
    y?: number,
    relativeTo?: string,
    relativeToPoint?: string,
  ) {
    this.label = label;
    this.x = x;
    this.y = y;
    this.relativeTo = relativeTo;
    this.relativeToPoint = relativeToPoint;
  }

  isResolved(): boolean {
    return (
      this.x !== undefined &&
      this.y !== undefined &&
      this.relativeTo === undefined &&
      this.relativeToPoint === undefined &&
      !this.isShovel()
    );
  }

  isRelativeTo(): boolean {
    return this.relativeTo !== undefined && this.relativeToPoint === undefined;
  }

  isBetween(): boolean {
    return this.relativeTo !== undefined && this.relativeToPoint !== undefined;
  }

  isShovel(): boolean {
    return this.label === "X";
  }
}

function readInput(input: string[]): Point[] {
  return input.map((line) => {
    if (line.includes("is at")) {
      // A is at 10606,13707
      const [label, location] = line.split(" is at ");
      const [x, y] = location.split(",").map(Number);

      return new Point(label, x, y);
    } else if (line.includes("from")) {
      // B is +17,-161 from A
      const [label, location, point] = line
        .replace("is ", "")
        .replace("from ", "")
        .split(" ");
      const [x, y] = location.split(",").map(Number);

      return new Point(label, x, y, point);
    } else {
      // SHOVEL is between F and C
      const [label, point1, point2] = line
        .replace("is between ", "")
        .replace("and ", "")
        .split(" ");

      return new Point(label, undefined, undefined, point1, point2);
    }
  });
}

function normalizePoints(points: Point[]): Map<string, Point> {
  const normalizedPoints = new Map<string, Point>();

  // Add all the points that are already resolved to the normalized points
  for (const point of points) {
    if (point.isResolved()) {
      normalizedPoints.set(point.label, point);
    }
  }

  // while (points.some((point) => !point.isResolved())) {
  for (const point of points) {
    const resolvedPoint = resolvePoint(points, normalizedPoints, point);
    normalizedPoints.set(point.label, resolvedPoint);
  }

  // console.log(normalizedPoints);
  // break;
  // }

  return normalizedPoints;
}

function resolvePoint(
  points: Point[],
  normalizedPoints: Map<string, Point>,
  point: Point,
): Point {
  if (!point) {
    return null!;
  }

  if (point.isShovel()) {
    console.log(`Resolving shovel ${point.label}`);
  }

  if (normalizedPoints.has(point.label)) {
    return normalizedPoints.get(point.label)!;
  }

  if (point.isResolved()) {
    return point;
  }

  if (point.isRelativeTo()) {
    const relativePointCandidate = points.find(
      (p) => p.label === point.relativeTo!,
    )!;
    if (!relativePointCandidate) {
      return null!;
    }

    const relativePoint = resolvePoint(
      points,
      normalizedPoints,
      relativePointCandidate,
    );
    if (!relativePoint) {
      return null!;
    }

    return new Point(
      point.label,
      relativePoint.x! + point.x!,
      relativePoint.y! + point.y!,
    );
  }

  // if (point.isBetween()) {
  const point1Candidate = points.find((p) => p.label === point.relativeTo!)!;
  const point2Candidate = points.find(
    (p) => p.label === point.relativeToPoint!,
  )!;
  if (!point1Candidate || !point2Candidate) {
    return null!;
  }

  const point1 = resolvePoint(points, normalizedPoints, point1Candidate);
  const point2 = resolvePoint(points, normalizedPoints, point2Candidate);
  if (!point1 || !point2) {
    return null!;
  }

  return new Point(
    point.label,
    (point1.x! + point2.x!) / 2,
    (point1.y! + point2.y!) / 2,
  );
  // }
}

// Enough helpers, let's solve the problem
// ----------------------------------------

const parsedInput = readInput(inputLines);
// console.log(parsedInput);

const normalizedPoints = normalizePoints(parsedInput);

for (const point of normalizedPoints.values()) {
  if (point) console.log(point.label, point.x, point.y);
}

// console.log(normalizedPoints.get("MFPM"));
// console.log(normalizedPoints.get("QM"));
// console.log(normalizedPoints.get("CP"));
// console.log(normalizedPoints.get("DPKR"));
// console.log(normalizedPoints.get("X"));
