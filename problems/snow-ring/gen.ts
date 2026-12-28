function build(random: Random, n: number, top: number) {
  return `${n}\n${Array.from({ length: n }, () => random(1, top)).join(" ")}`
}

function small(random: Random) {
  return build(random, random(1, 6), 12)
}

function large(random: Random) {
  return build(random, 200, 1000000)
}

function edges() {
  const list = (n: number, pile: (i: number) => number) => `${n}\n${Array.from({ length: n }, (_, i) => pile(i)).join(" ")}`
  return ["1\n1000000", "2\n1 1", "3\n1 1 1000000", "4\n1 9 9 1", list(200, () => 1000000), list(200, () => 1), list(200, (i) => i + 1), list(200, (i) => (i % 2 ? 1000000 : 1)), list(199, (i) => Math.abs(100 - i) + 1)]
}
