type Split = (low: number, high: number) => number

function garden(numbers: number[], split: Split, one: number, other: number) {
  const row = [...numbers]
  row[one] = numbers[other]
  row[other] = numbers[one]
  const places: number[][] = []
  const waiting = [[0, row.length - 1, -1, 0]]
  while (waiting.length) {
    const [low, high, parent, side] = waiting.pop()!
    if (low > high) continue
    const middle = split(low, high)
    places.push([row[middle], 0, 0])
    if (parent >= 0) places[parent][side] = places.length
    const here = places.length - 1
    waiting.push([low, middle - 1, here, 1], [middle + 1, high, here, 2])
  }
  return [places.length, ...places.map((place) => place.join(" "))].join("\n")
}

function rising(random: Random, n: number, step: number) {
  let number = 0
  return Array.from({ length: n }, () => (number += random(1, step)))
}

function pair(random: Random, n: number) {
  const one = random(0, n - 2)
  return [one, random(one + 1, n - 1)]
}

function small(random: Random) {
  const n = random(2, 9)
  const [one, other] = pair(random, n)
  return garden(rising(random, n, random(1, 9)), random, one, other)
}

function large(random: Random) {
  const [one, other] = pair(random, 200000)
  return garden(rising(random, 200000, 5000), random, one, other)
}

function edges(random: Random) {
  const n = 200000
  const numbers = rising(random, n, 5000)
  const zigzag = (low: number, high: number) => ((high - low) % 2 ? low : high)
  return [
    "2\n5 2 0\n9 0 0",
    "2\n1000000000 0 2\n1 0 0",
    garden(numbers, (low) => low, 0, n - 1),
    garden(numbers, (_, high) => high, 0, n - 1),
    garden(numbers, zigzag, 99999, 100000),
    garden(numbers, (low, high) => (low + high) >> 1, 0, 1),
    garden(numbers, (low, high) => (low + high) >> 1, n - 2, n - 1),
    garden(numbers, (low, high) => (low + high) >> 1, 0, n >> 1),
    garden(rising(random, 60, 100), random, 3, 41),
  ]
}
