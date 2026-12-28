function build(random: Random, n: number, k: number, end: number) {
  return `${n} ${k}\n${Array.from({ length: n }, () => random(0, end)).join(" ")}`
}

function small(random: Random) {
  const n = random(1, 7)
  return build(random, n, random(1, n), random(1, 25))
}

function large(random: Random) {
  return build(random, 200000, 5000, 1000000000)
}

function edges() {
  const list = (k: number, house: (i: number) => number) => `200000 ${k}\n${Array.from({ length: 200000 }, (_, i) => house(i)).join(" ")}`
  return ["1 1\n0", "2 1\n0 1000000000", "2 1\n0 999999999", "2 2\n5 5", "3 1\n10 9 8", list(1, () => 1000000000), list(200000, (i) => 5000 * i), list(199999, (i) => 5000 * i), list(1, (i) => 5000 * i), list(1000, (i) => 200000 - i)]
}
