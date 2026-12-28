function build(random: Random, n: number, low: number, top: number) {
  return `${n}\n${Array.from({ length: n }, () => random(low, top)).join(" ")}`
}

function small(random: Random) {
  return build(random, random(1, 10), 1, random(2, 12))
}

function large(random: Random) {
  return build(random, 100000, 90000, 100000)
}

function edges() {
  const list = (rower: (i: number) => number) => `100000\n${Array.from({ length: 100000 }, (_, i) => rower(i)).join(" ")}`
  return ["1\n1", "1\n100000", "2\n6 5", "2\n5 6", "3\n1 1 1", list(() => 100000), list((i) => i + 1), list((i) => 100000 - i), list((i) => (i % 2 ? 100000 : 1)), list((i) => Math.abs(50000 - i) + 1), list((i) => (i === 50000 ? 1 : 100000))]
}
