const MOST = 200000

function build(g: number, lengths: number[]) {
  return `${lengths.length} ${g}\n${lengths.join(" ")}`
}

function list(length: number, ribbon: (i: number) => number) {
  return Array.from({ length }, (_, i) => ribbon(i))
}

function small(random: Random) {
  const g = random(1, [1, 4, 50][random(0, 2)])
  const most = random(2, 40)
  return build(g, list(random(2, 12), () => (random(0, 4) ? Math.min(MOST, g * random(1, most)) : random(1, MOST))))
}

function large(random: Random) {
  return build(1, list(100000, () => random(1, MOST)))
}

function edges(random: Random) {
  const n = 100000
  return [
    "2 1\n1 1",
    `2 ${MOST}\n${MOST} ${MOST}`,
    `2 ${MOST}\n1 ${MOST}`,
    "3 5\n1 2 3",
    build(1, list(n, () => 1)),
    build(MOST, list(n, () => MOST)),
    build(1, list(n, (i) => i + 1)),
    build(2, list(n, (i) => 2 * i + 2)),
    build(1, list(n, () => 166320)),
    build(1, list(n, (i) => 2 ** (i % 18))),
    build(3, list(2000, () => random(1, 900) * 3)),
    build(1, list(2000, () => random(1, MOST))),
  ]
}
