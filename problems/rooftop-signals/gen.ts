function build(random: Random, n: number, top: number) {
  return `${n}\n${Array.from({ length: n }, () => random(1, top)).join(" ")}`
}

function small(random: Random) {
  return build(random, random(1, 8), random(1, 6))
}

function large(random: Random) {
  return build(random, 200000, 1000)
}

function edges() {
  const list = (height: (i: number) => number) => `200000\n${Array.from({ length: 200000 }, (_, i) => height(i)).join(" ")}`
  return ["1\n5", "2\n1 1", "3\n2 1 2", "3\n1 2 1", "3\n2 2 3", list(() => 1000000000), list((i) => i + 1), list((i) => 200000 - i), list((i) => Math.abs(100000 - i) + 1), list((i) => (i % 2) + 1), list((i) => 100000 - Math.abs(100000 - i) + 1)]
}
