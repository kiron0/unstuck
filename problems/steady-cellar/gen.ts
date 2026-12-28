function build(random: Random, n: number, d: number, top: number) {
  return `${n} ${d}\n${Array.from({ length: n }, () => random(0, top)).join(" ")}`
}

function small(random: Random) {
  return build(random, random(1, 12), random(0, 5), random(1, 10))
}

function large(random: Random) {
  return build(random, 200000, 999990000, 1000000000)
}

function edges() {
  const list = (d: number, hour: (i: number) => number) => `200000 ${d}\n${Array.from({ length: 200000 }, (_, i) => hour(i)).join(" ")}`
  return [
    "1 0\n0",
    "2 0\n1 2",
    "2 1\n1 2",
    list(0, () => 1000000000),
    list(0, (i) => i),
    list(1000, (i) => i),
    list(1000, (i) => 200000 - i),
    list(999999999, (i) => (i % 2 ? 1000000000 : 0)),
    list(1000000000, (i) => (i % 2 ? 1000000000 : 0)),
    list(100000, (i) => Math.abs(100000 - i)),
  ]
}
