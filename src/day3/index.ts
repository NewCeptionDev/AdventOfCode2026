import { get } from "http"
import { test, readInput } from "../utils/index"
import {
  readInputFromSpecialFile,
  readTestFile,
  splitToLines,
} from "../utils/readInput"

const prepareInput = (rawInput: string) => rawInput

const input = prepareInput(readInput())

const enum Tile {
  TREE,
  GROUND,
}

type Grid = Map<number, Map<number, Tile>>

const parseGrid = (input: string[]): Grid => {
  const grid = new Map()

  input.forEach((line, index) => {
    const row = new Map<number, Tile>()

    line.split("").forEach((char, index) => {
      row.set(index, char === "#" ? Tile.TREE : Tile.GROUND)
    })
    grid.set(index, row)
  })

  return grid
}

const checkForSlightLeftTurnedSquare = (
  grid: Grid,
  x: number,
  y: number,
  gridSize: number,
): number => {
  let squaresFound = 0

  for (let m = x - 2; m >= 0; m--) {
    for (let n = y + 1; n < y + (x - m) && n < gridSize; n++) {
      if (
        grid.get(n).get(m) === Tile.TREE &&
        checkIsSlightLeftTurnedSquare(grid, x, y, x - m, n - y)
      ) {
        squaresFound++
      }
    }
  }

  return squaresFound
}

const checkForSlightRightTurnedSquare = (
  grid: Grid,
  x: number,
  y: number,
  gridSize: number,
): number => {
  let squaresFound = 0

  for (let m = x + 2; m < gridSize; m++) {
    for (let n = y + 1; n < y + (m - x) && n < gridSize; n++) {
      if (
        grid.get(n).get(m) === Tile.TREE &&
        checkIsSlightRightTurnedSquare(grid, x, y, m - x, n - y)
      ) {
        squaresFound++
      }
    }
  }

  return squaresFound
}

const checkFor90DegreeTurnedSquares = (
  grid: Grid,
  x: number,
  y: number,
  gridSize: number,
): number => {
  let squaresFound = 0

  for (let m = y + 2; m < gridSize; m += 2) {
    if (
      grid.get(m).get(x) === Tile.TREE &&
      checkIs90DegreeTurnedSquare(grid, x, y, m - y)
    ) {
      squaresFound++
    }
  }

  return squaresFound
}

const checkForNormalSquares = (
  grid: Grid,
  x: number,
  y: number,
  gridSize: number,
): number => {
  let squaresFound = 0
  const row = grid.get(y)

  for (let m = x + 1; m < gridSize; m++) {
    if (row.get(m) === Tile.TREE && checkIsNormalSquare(grid, x, y, m - x)) {
      squaresFound++
    }
  }

  return squaresFound
}

const checkIsSlightLeftTurnedSquare = (
  grid: Grid,
  x: number,
  y: number,
  xDiff: number,
  yDiff: number,
): boolean => {
  const bottomX = x - xDiff + yDiff
  const bottomY = y + yDiff + xDiff
  const bottom =
    grid.has(bottomY) &&
    grid.get(bottomY).has(bottomX) &&
    grid.get(bottomY).get(bottomX) === Tile.TREE
  const leftX = bottomX + xDiff
  const leftY = bottomY - yDiff
  const left =
    grid.has(leftY) &&
    grid.get(leftY).has(leftX) &&
    grid.get(leftY).get(leftX) === Tile.TREE

  return bottom && left
}

const checkIsSlightRightTurnedSquare = (
  grid: Grid,
  x: number,
  y: number,
  xDiff: number,
  yDiff: number,
): boolean => {
  const bottomX = x + xDiff - yDiff
  const bottomY = y + yDiff + xDiff
  const bottom =
    grid.has(bottomY) &&
    grid.get(bottomY).has(bottomX) &&
    grid.get(bottomY).get(bottomX) === Tile.TREE
  const leftX = bottomX - xDiff
  const leftY = bottomY - yDiff
  const left =
    grid.has(leftY) &&
    grid.get(leftY).has(leftX) &&
    grid.get(leftY).get(leftX) === Tile.TREE

  return bottom && left
}

const checkIs90DegreeTurnedSquare = (
  grid: Grid,
  x: number,
  y: number,
  spacing: number,
) => {
  const yToCheck = y + spacing / 2
  const left =
    grid.has(yToCheck) &&
    grid.get(yToCheck).has(x - spacing / 2) &&
    grid.get(yToCheck).get(x - spacing / 2) === Tile.TREE
  const right =
    grid.has(yToCheck) &&
    grid.get(yToCheck).has(x + spacing / 2) &&
    grid.get(yToCheck).get(x + spacing / 2) === Tile.TREE

  return left && right
}

const checkIsNormalSquare = (
  grid: Grid,
  x: number,
  y: number,
  spacing: number,
) => {
  const bottomLeft =
    grid.has(y + spacing) && grid.get(y + spacing).get(x) === Tile.TREE
  const bottomRight =
    grid.has(y + spacing) &&
    grid.get(y + spacing).has(x + spacing) &&
    grid.get(y + spacing).get(x + spacing) === Tile.TREE

  return bottomLeft && bottomRight
}

const goA = (input) => {
  const lines = splitToLines(input)
  const grid = parseGrid(lines)
  const gridSize = Array.from(grid.keys()).length

  let squares = 0

  for (let y = 0; y < gridSize; y++) {
    for (let x = 0; x < gridSize; x++) {
      if (grid.get(y).get(x) === Tile.TREE) {
        squares += checkForNormalSquares(grid, x, y, gridSize)
      }
    }
  }

  return squares
}

const goB = (input) => {
  const lines = splitToLines(input)
  const grid = parseGrid(lines)
  const gridSize = Array.from(grid.keys()).length

  let squares = 0

  for (let y = 0; y < gridSize; y++) {
    for (let x = 0; x < gridSize; x++) {
      if (grid.get(y).get(x) === Tile.TREE) {
        squares += checkForNormalSquares(grid, x, y, gridSize)
        squares += checkFor90DegreeTurnedSquares(grid, x, y, gridSize)
        squares += checkForSlightRightTurnedSquare(grid, x, y, gridSize)
        squares += checkForSlightLeftTurnedSquare(grid, x, y, gridSize)
      }
    }
  }

  return squares
}

/* Tests */

test(goB(readInputFromSpecialFile("testInput1.txt")), 5)
test(goB(readInputFromSpecialFile("testInput2.txt")), 196)
test(goB(readInputFromSpecialFile("testInput3.txt")), 1)

/* Results */

console.time("Time")
const resultA = goA(input)
const resultB = goB(input)
console.timeEnd("Time")

console.log("Solution to part 1:", resultA)
console.log("Solution to part 2:", resultB)
