function build(steps: number[]) {
  return `${steps.length}\n${steps.join(" ")}`
}

function small(random: Random) {
  return build(Array.from({ length: random(1, 4) }, () => random(0, 3)))
}

function large(random: Random) {
  return build(Array.from({ length: 200000 }, () => random(0, 1000000000)))
}

function edges(random: Random) {
  const M = 1000000000
  const list = (length: number, barrels: (i: number) => number) => Array.from({ length }, (_, i) => barrels(i))
  return [
    "1\n0",
    `1\n${M}`,
    "2\n0 3",
    "4\n1 1 0 5",
    "5\n5 0 5 0 0",
    "3\n1 2 3",
    build(list(200000, () => 0)),
    build(list(200000, () => M)),
    build(list(199999, () => M)),
    build(list(200000, (i) => (i % 2 ? M : i === 0 ? 1 : 0))),
    build(list(200000, (i) => (i % 2 ? random(0, M) : random(0, 1)))),
    build(list(199999, (i) => (i === 199998 ? 536870912 : random(0, 1023)))),
  ]
}
