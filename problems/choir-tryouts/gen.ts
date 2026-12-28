function build(random: Random, n: number, top: number) {
  return `${n}\n${Array.from({ length: n }, () => random(1, top)).join(" ")}`
}

function small(random: Random) {
  return build(random, random(1, 11), random(2, 12))
}

function large(random: Random) {
  return build(random, 200000, 1000000000)
}

function edges() {
  const list = (score: (i: number) => number) => `200000\n${Array.from({ length: 200000 }, (_, i) => score(i)).join(" ")}`
  return ["1\n1", "4\n4 3 2 1", "4\n1 2 3 4", list((i) => i + 1), list((i) => 200000 - i), list(() => 1000000000), list((i) => (i % 2 ? 1 : 1000000000))]
}
