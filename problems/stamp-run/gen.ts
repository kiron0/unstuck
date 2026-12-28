function build(random: Random, n: number, top: number) {
  return `${n}\n${Array.from({ length: n }, () => random(1, top)).join(" ")}`
}

function small(random: Random) {
  return build(random, random(1, 14), random(3, 25))
}

function large(random: Random) {
  return build(random, 200000, 250000)
}

function edges() {
  const list = (stamp: (i: number) => number) => `200000\n${Array.from({ length: 200000 }, (_, i) => stamp(i)).join(" ")}`
  return ["1\n1", "1\n1000000000", "2\n7 7", "2\n1 3", "3\n1 3 5", "5\n5 1 3 6 7", list((i) => i + 1), list((i) => 1000000000 - i), list((i) => 2 * i + 1), list(() => 5), list((i) => 3 * i + 1), list((i) => i + 1 + Math.floor(i / 100))]
}
