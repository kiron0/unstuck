function build(random: Random, corners: number[][]) {
  const start = random(0, corners.length - 1)
  const moved = [...corners.slice(start), ...corners.slice(0, start)]
  if (random(0, 1)) moved.reverse()
  const turned = random(0, 1) ? moved : moved.map(([x, y]) => [y, x])
  return `${turned.length}\n${turned.map((corner) => corner.join(" ")).join("\n")}`
}

function shape(random: Random, n: number, wide: number, high: number) {
  const places = Array.from({ length: 2 * wide - 1 }, (_, i) => i + 1 - wide)
  for (let i = 0; i < n - 2; i++) {
    const j = random(i, places.length - 1)
    ;[places[i], places[j]] = [places[j], places[i]]
  }
  const chosen = places.slice(0, n - 2)
  const split = random(1, n - 2)
  const below = chosen.slice(0, split).sort((one, other) => one - other)
  const above = chosen.slice(split).sort((one, other) => other - one)
  return build(random, [
    [-wide, 0],
    ...below.map((x) => [x, -random(1, high)]),
    [wide, 0],
    ...above.map((x) => [x, random(1, high)]),
  ])
}

function small(random: Random) {
  const wide = random(3, 9)
  return shape(random, random(3, wide + 3), wide, random(1, 9))
}

function large(random: Random) {
  return shape(random, 100000, 100000, 100000)
}

function edges(random: Random) {
  const M = 100000
  const line = (i: number) => (i < 50000 ? [i - 25000, -7] : [74999 - i, 8])
  return [
    "3\n0 0\n1 0\n0 1",
    "4\n0 0\n0 1\n1 1\n1 0",
    `4\n${-M} ${-M}\n${M} ${-M}\n${M} ${M}\n${-M} ${M}`,
    `3\n${-M} ${-M}\n${M} ${M - 1}\n${M - 1} ${M}`,
    "5\n0 0\n2 0\n4 0\n4 4\n2 2",
    build(random, Array.from({ length: 100000 }, (_, i) => line(i))),
    shape(random, 99999, 50000, 100000),
    shape(random, 3, 100000, 1),
    shape(random, 100, 60, 20),
    shape(random, 60, 100, 60),
    shape(random, 12, 200, 100),
  ]
}
