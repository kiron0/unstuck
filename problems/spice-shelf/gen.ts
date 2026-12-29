function build(random: Random, n: number, jar: (i: number) => number) {
  return `${n}\n${Array.from({ length: n }, (_, i) => jar(i)).join(" ")}`
}

function sparse(random: Random, bits: number, most: number) {
  let jar = 0
  for (let i = random(0, most); i > 0; i--) jar |= 2 ** random(0, bits - 1)
  return jar
}

function small(random: Random) {
  const bits = random(1, 6)
  return build(random, random(1, 10), () => sparse(random, bits, 2))
}

function large(random: Random) {
  return build(random, 100000, () => sparse(random, 19, 1))
}

function edges(random: Random) {
  return [
    "1\n0",
    "1\n1000000",
    "2\n0 0",
    "3\n6 2 1",
    "4\n0 1 0 2",
    build(random, 19, (i) => 2 ** i),
    build(random, 100000, () => 0),
    build(random, 100000, () => 1000000),
    build(random, 100000, (i) => 2 ** (i % 19)),
    build(random, 100000, (i) => 2 ** (18 - (i % 19))),
    build(random, 100000, (i) => i),
    build(random, 100000, () => random(0, 1000000)),
    build(random, 3000, () => sparse(random, 19, 1)),
  ]
}
