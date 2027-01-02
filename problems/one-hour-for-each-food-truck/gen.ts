function build(budget: number, power: number[], hourly: number[]) {
  return `${power.length} ${budget}\n${power.join(" ")}\n${hourly.join(" ")}`
}

function list(length: number, value: (i: number) => number) {
  return Array.from({ length }, (_, i) => value(i))
}

function small(random: Random) {
  const n = random(1, 25)
  const top = random(1, 40)
  const price = random(1, 6)
  return build(random(1, random(0, 1) ? 30 : 300), list(n, () => random(1, top)), list(n, () => random(1, price)))
}

function large(random: Random) {
  const n = 100000
  const budget = random(1, 1000) * 10 ** random(6, 12)
  return build(budget, list(n, () => random(1, 100000)), list(n, () => random(1, 100000)))
}

function edges(random: Random) {
  const n = 100000
  const top = 100000
  return [
    build(1, [1], [1]),
    build(2, [1], [1]),
    build(10, [9, 1], [1, 1]),
    build(100, [90, 1, 1, 1], [5, 1, 1, 1]),
    build(10 ** 15, list(n, () => top), list(n, () => top)),
    build(10 ** 15, list(n, () => 1), list(n, () => 1)),
    build(10 ** 10 + 1, list(n, () => 1), list(n, () => 1)),
    build(10 ** 10, list(n, () => 1), list(n, () => 1)),
    build(10 ** 11, list(n, (i) => top - i), list(n, (i) => (i % 100) + 1)),
    build(10 ** 11, list(n, (i) => i + 1), list(n, (i) => 100 - (i % 100))),
    build(top, list(n, () => top), list(n, () => 1)),
    build(200000, list(n, (i) => (i % 300 === 0 ? top : 1)), list(n, () => random(1, 5))),
    build(50000, list(1900, () => random(1, 40000)), list(1900, () => random(1, 50))),
  ]
}
