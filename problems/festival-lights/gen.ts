function build(random: Random, n: number, k: number) {
  return `${n} ${k}\n${Array.from({ length: n }, () => random(1, k)).join(" ")}`
}

function small(random: Random) {
  const n = random(1, 9)
  return build(random, n, random(1, Math.min(n, 4)))
}

function large(random: Random) {
  return build(random, 200000, 20000)
}

function edges() {
  const list = (k: number, colour: (i: number) => number) => `200000 ${k}\n${Array.from({ length: 200000 }, (_, i) => colour(i)).join(" ")}`
  return ["1 1\n1", "2 2\n1 1", "4 2\n1 1 1 2", list(1, () => 1), list(2, () => 1), list(2, (i) => (i < 199999 ? 1 : 2)), list(200000, (i) => i + 1), list(200000, (i) => Math.max(1, i)), list(100000, (i) => (i % 100000) + 1)]
}
