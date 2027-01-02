function build(random: Random, n: number, c: number, k: number, painted: number, top: number) {
  const colours = Array.from({ length: n }, () => (random(1, 100) <= painted ? random(1, c) : 0))
  const prices = colours.map(() => Array.from({ length: c }, () => random(1, top)).join(" "))
  return [`${n} ${c} ${k}`, colours.join(" "), ...prices].join("\n")
}

function small(random: Random) {
  const n = random(1, 7)
  return build(random, n, random(1, 4), random(1, n), random(0, 70), random(2, 20))
}

function large(random: Random) {
  return build(random, 200, 50, random(80, 200), 20, 1000000)
}

function edges(random: Random) {
  return [
    "1 1 1\n0\n5",
    "1 1 1\n1\n5",
    "2 1 2\n0 0\n1\n1",
    "3 2 3\n0 0 0\n1 9\n1 9\n1 9",
    build(random, 200, 50, 200, 0, 1000000),
    build(random, 200, 50, 1, 0, 1000000),
    build(random, 200, 50, 100, 0, 1),
    build(random, 200, 50, 150, 100, 1000000),
    build(random, 200, 1, 1, 50, 1000000),
    build(random, 200, 1, 2, 50, 1000000),
    build(random, 200, 2, 200, 0, 1000000),
    build(random, 200, 2, 100, 30, 1000000),
    build(random, 9, 3, 4, 20, 50),
  ]
}
