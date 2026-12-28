function build(random: Random, n: number, top: number) {
  return `${n}\n${Array.from({ length: n }, () => random(0, top)).join(" ")}`
}

function small(random: Random) {
  return build(random, random(1, 9), 12)
}

function large(random: Random) {
  return build(random, 200000, 10000)
}

function edges() {
  const list = (tip: (i: number) => number) => `200000\n${Array.from({ length: 200000 }, (_, i) => tip(i)).join(" ")}`
  return ["1\n0", "1\n10000", "2\n5 5", "3\n5 5 5", "3\n0 9 0", "4\n9 1 1 9", list(() => 10000), list(() => 0), list((i) => (i % 3 ? 1 : 10000)), list((i) => (i % 2 ? 0 : 10000))]
}
