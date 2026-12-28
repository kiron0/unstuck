function build(random: Random, n: number, k: number, top: number) {
  return `${n} ${k}\n${Array.from({ length: n }, () => random(0, top)).join(" ")}`
}

function small(random: Random) {
  return build(random, random(1, 9), random(0, 5), random(1, 8))
}

function large(random: Random) {
  return build(random, 200000, 50, 100)
}

function edges() {
  const list = (k: number, day: (i: number) => number) => `200000 ${k}\n${Array.from({ length: 200000 }, (_, i) => day(i)).join(" ")}`
  return ["1 0\n0", "1 5\n5", "1 5\n4", list(0, () => 0), list(1000000000, () => 0), list(1000000000, () => 1000000000), list(0, () => 1000000000), list(500000000, (i) => (i % 2 ? 0 : 1000000000)), list(500000000, (i) => (i < 100000 ? 0 : 1000000000))]
}
