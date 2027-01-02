function square(x: number, y: number, a: number, b: number) {
  return [[x, y], [x + a, y + b], [x + a - b, y + b + a], [x - b, y + a]]
}

function mix(random: Random, pegs: number[][]) {
  for (let i = 3; i > 0; i--) {
    const other = random(0, i)
    const peg = pegs[i]
    pegs[i] = pegs[other]
    pegs[other] = peg
  }
  return pegs.flat().join(" ")
}

function tent(random: Random, top: number) {
  const reach = Math.max(1, Math.floor(top / 4))
  const near = () => random(-reach, reach)
  const x = near()
  const y = near()
  const a = near()
  const b = near()
  const kind = random(0, 5)
  if (kind <= 1) return mix(random, square(x, y, a, b))
  if (kind === 2) {
    const pegs = square(x, y, a, b)
    pegs[random(0, 3)][random(0, 1)] += random(0, 1) ? 1 : -1
    return mix(random, pegs)
  }
  if (kind === 3) return mix(random, [[x + a, y], [x, y + b], [x - a, y], [x, y - b]])
  if (kind === 4) return mix(random, [[x, y], [x + a, y], [x + a, y + b], [x, y + b]])
  return mix(random, [0, 0, 0, 0].map(() => [near(), near()]))
}

function build(tents: string[]) {
  return `${tents.length}\n${tents.join("\n")}`
}

function small(random: Random) {
  const top = random(4, 30)
  return build(Array.from({ length: random(1, 8) }, () => tent(random, top)))
}

function large(random: Random) {
  return build(Array.from({ length: 50000 }, () => tent(random, 10000000)))
}

function edges(random: Random) {
  const top = 10000000
  return [
    "1\n0 0 0 0 0 0 0 0",
    "1\n0 0 1 0 0 1 1 1",
    "1\n0 3 4 0 8 3 4 6",
    "1\n0 0 0 0 1 1 1 1",
    "1\n0 0 1 1 2 2 3 3",
    "1\n0 0 2 0 0 2 1 1",
    `1\n${-top} ${-top} ${top} ${top} ${-top} ${top} ${top} ${-top}`,
    `1\n${-top} 0 0 ${top} ${top} 0 0 ${-top}`,
    `1\n${-top} ${-top} ${top} ${top} ${-top} ${top} ${top} ${1 - top}`,
    `1\n${-top} 0 0 ${top - 1} ${top} 0 0 ${1 - top}`,
    build(Array.from({ length: 1500 }, () => tent(random, 5))),
    build(Array.from({ length: 50000 }, () => tent(random, 4000))),
    build(Array.from({ length: 50000 }, () => "0 1 1 0 0 0 1 1")),
  ]
}
