function build(random: Random, n: number, top: number) {
  return `${n}\n${Array.from({ length: n }, () => random(0, top)).join(" ")}`
}

function small(random: Random) {
  return build(random, random(1, 9), random(1, 7))
}

function large(random: Random) {
  return build(random, 200000, 1000000000)
}

function edges() {
  const list = (height: (i: number) => number) => `200000\n${Array.from({ length: 200000 }, (_, i) => height(i)).join(" ")}`
  return ["1\n5", "2\n5 1", "3\n5 0 2", "3\n0 5 0", "3\n1000000000 0 1000000000", list((i) => (i % 199999 ? 0 : 1000000000)), list((i) => i), list((i) => 200000 - i), list(() => 1000000000), list((i) => Math.abs(100000 - i)), list((i) => (i % 2 ? 1000000000 : 0))]
}
