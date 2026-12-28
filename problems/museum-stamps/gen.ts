function build(random: Random, n: number, s: number, top: number) {
  return `${n} ${s}\n${Array.from({ length: n }, () => random(-top, Math.floor(top / 2))).join(" ")}`
}

function small(random: Random) {
  return build(random, random(1, 10), random(0, 12), random(2, 10))
}

function large(random: Random) {
  return build(random, 200000, 1000000000, 1000000000)
}

function edges() {
  const list = (s: number, change: (i: number) => number) => `200000 ${s}\n${Array.from({ length: 200000 }, (_, i) => change(i)).join(" ")}`
  return [
    "1 0\n0",
    "1 0\n-1",
    "1 1000000000\n-1000000000",
    "3 5\n-5 -5 -5",
    list(0, () => -1000000000),
    list(1000000000, () => 1000000000),
    list(1000000000, () => -1),
    list(1000000000, (i) => -i - 1),
    list(1000000000, (i) => i - 200000),
    list(0, (i) => (i % 2 ? -1000000000 : 999999999)),
  ]
}
