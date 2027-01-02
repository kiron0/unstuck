function build(m: number, rows: number[], stencils: number[]) {
  return `${rows.length} ${m}\n${rows.join(" ")}\n${stencils.join(" ")}`
}

function list(random: Random, length: number, top: number) {
  return Array.from({ length }, () => random(0, top))
}

function small(random: Random) {
  const k = random(1, 6)
  const top = random(0, 1) ? 15 : 1000000000
  return build(random(1, random(0, 1) ? 12 : 300), list(random, k, top), list(random, k, top))
}

function large(random: Random) {
  return build(random(10 ** 11, 10 ** 12), list(random, 30, 1000000000), list(random, 30, 1000000000))
}

function edges(random: Random) {
  const top = 1000000000
  const all = 2 ** 29 - 1
  return [
    build(1, [5], [3]),
    build(2, [5], [3]),
    build(4, [2, 4], [7, 7]),
    build(2, [8, 9, 10], [1, 2, 3]),
    build(3, [8, 9, 10], [1, 2, 3]),
    build(10 ** 12, [top], [top]),
    build(10 ** 12, list(random, 30, top), Array.from({ length: 30 }, () => 0)),
    build(10 ** 12, list(random, 30, top), Array.from({ length: 30 }, (_, i) => (i === 29 ? all : 0))),
    build(10 ** 12, list(random, 30, top), Array.from({ length: 30 }, () => all)),
    build(2 ** 39, list(random, 30, top), list(random, 30, top)),
    build(2 ** 39 + 29, list(random, 30, top), list(random, 30, top)),
    build(90000, list(random, 30, top), list(random, 30, top)),
  ]
}
