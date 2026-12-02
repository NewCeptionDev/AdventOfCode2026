import { test, readInput } from "../utils/index"

const prepareInput = (rawInput: string) => rawInput

const input = prepareInput(readInput())

enum Waypoint {
  RED = 0,
  ORANGE = 1,
  YELLOW = 2,
  GREEN = 3,
  BLUE = 4,
  VIOLET = 5,
}

const getWaypoint = (instruction: string): Waypoint => {
  switch (instruction) {
    case "r":
      return Waypoint.RED
    case "o":
      return Waypoint.ORANGE
    case "y":
      return Waypoint.YELLOW
    case "g":
      return Waypoint.GREEN
    case "b":
      return Waypoint.BLUE
    case "v":
      return Waypoint.VIOLET
    default:
      throw Error("Unknown Instruction")
  }
}

const parseInput = (input: string): string[] => {
  return input.trim().split("")
}

const goA = (input) => {
  const instructions = parseInput(input)
  let distance = 0
  let currentWayPoint = Waypoint.RED

  for (let instruction of instructions) {
    const nextWaypoint = getWaypoint(instruction)

    const distanceBetweenWaypoints = nextWaypoint - currentWayPoint

    distance +=
      distanceBetweenWaypoints > 0
        ? distanceBetweenWaypoints
        : 6 + distanceBetweenWaypoints

    currentWayPoint = nextWaypoint
  }

  return distance
}

const mapInstructions = (instructions: string[]): Map<Waypoint, number> => {
  const instructionsMap: Map<Waypoint, number> = new Map()

  for (let instruction of instructions) {
    const waypoint = getWaypoint(instruction)

    if (!instructionsMap.has(waypoint)) {
      instructionsMap.set(waypoint, 0)
    }

    instructionsMap.set(waypoint, instructionsMap.get(waypoint) + 1)
  }

  return instructionsMap
}

const calculateDistanceForJumpsOfSameWaypoint = (
  instructionMap: Map<Waypoint, number>,
): number => {
  return Array.from(instructionMap.values())
    .map((value) => value - 1)
    .map((value) => value * 6)
    .reduce(
      (prev, curr) => prev + curr,
      instructionMap.has(Waypoint.RED) ? 6 : 0,
    )
}

const getWaypointValueForDistanceCalculation = (waypoint: Waypoint): number => {
  if (waypoint === Waypoint.RED) {
    return 6
  }
  return waypoint
}

const calculateDistanceForJumpsOfDifferentWaypoints = (
  instructionMap: Map<Waypoint, number>,
): number => {
  let distance = 0

  const differentWaypoints = Array.from(instructionMap.keys())
    .map((waypoint) => getWaypointValueForDistanceCalculation(waypoint))
    .sort()

  for (let i = 1; i < differentWaypoints.length; i++) {
    distance += 6 - (differentWaypoints[i] - differentWaypoints[i - 1])
  }

  return distance
}

const goB = (input) => {
  const instructions = parseInput(input)
  const instructionMap: Map<Waypoint, number> = mapInstructions(instructions)

  return (
    calculateDistanceForJumpsOfSameWaypoint(instructionMap) +
    calculateDistanceForJumpsOfDifferentWaypoints(instructionMap)
  )
}

/* Tests */

test(goA("roygbv"), 11)
test(goB("vrvbvg"), 33)

/* Results */

console.time("Time")
const resultA = goA(input)
const resultB = goB(input)
console.timeEnd("Time")

console.log("Solution to part 1:", resultA)
console.log("Solution to part 2:", resultB)
