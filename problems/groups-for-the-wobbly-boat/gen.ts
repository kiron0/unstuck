function build(t: number, weights: number[]) {
  return `${weights.length} ${t}\n${weights.join(" ")}`
}

function people(random: Random, n: number, t: number, low: number, high: number) {
  return build(t, Array.from({ length: n }, () => random(low, high)))
}

function small(random: Random) {
  const high = random(1, 12)
  return people(random, random(1, 10), random(1, 2 * high + 1), 1, high)
}

function large(random: Random) {
  return people(random, 200000, 1000000000, 1, 1000000000)
}

function edges(random: Random) {
  const n = 200000
  return [
    "1 1\n1",
    "1 2\n1",
    "1 1000000000\n1000000000",
    people(random, n, 1000000000, 1, 1),
    people(random, n, 1000000000, 500000000, 500000000),
    people(random, n, 1000000000, 500000001, 1000000000),
    people(random, n, 1000000000, 499999990, 500000010),
    build(200001, Array.from({ length: n }, (_, i) => i + 1)),
    people(random, 15, 100, 1, 90),
    people(random, 15, 20, 9, 11),
  ]
}
