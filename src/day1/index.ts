import { readInput } from "../utils/index"
import { splitToLines } from "../utils/readInput"

const prepareInput = (rawInput: string) => rawInput

const input = prepareInput(readInput())

const getInputMap = (input: string): Map<number, number> => {
  const numbers: number[] = splitToLines(input).map((line) => parseInt(line))
  const numberMap: Map<number, number> = new Map()

  for (let number of numbers) {
    if (!numberMap.has(number)) {
      numberMap.set(number, 0)
    }

    numberMap.set(number, numberMap.get(number) + 1)
  }

  return numberMap
}

const getFirstThreeMultiplied = (
  entries: [number, number][],
  sortFunction: (a: [number, number], b: [number, number]) => number,
): number => {
  const sortedNumbers = entries.sort(sortFunction)

  return sortedNumbers[0][0] * sortedNumbers[1][0] * sortedNumbers[2][0]
}

const goA = (input) => {
  return getFirstThreeMultiplied(
    Array.from(getInputMap(input)),
    (first, second) => second[1] - first[1],
  )
}

const goB = (input) => {
  return getFirstThreeMultiplied(
    Array.from(getInputMap(input)),
    (first, second) => first[1] - second[1],
  )
}

/* Tests */

// test()

/* Results */

console.time("Time")
const resultA = goA(input)
const resultB = goB(input)
console.timeEnd("Time")

console.log("Solution to part 1:", resultA)
console.log("Solution to part 2:", resultB)
