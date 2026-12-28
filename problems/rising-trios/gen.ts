function build(random: Random, n: number, top: number) {
  return `${n}\n${Array.from({ length: n }, () => random(1, top)).join(" ")}`
}

function small(random: Random) {
  return build(random, random(1, 9), random(1, 9))
}

function large(random: Random) {
  return build(random, 200000, 1000000000)
}

function edges() {
  const list = (speed: (i: number) => number) => `200000\n${Array.from({ length: 200000 }, (_, i) => speed(i)).join(" ")}`
  return ["1\n5", "2\n1 2", "3\n1 2 3", "3\n2 2 2", list((i) => i + 1), list((i) => 200000 - i), list(() => 1000000000), list((i) => (i % 3) + 1), list((i) => Math.floor(i / 2) + 1)]
}
