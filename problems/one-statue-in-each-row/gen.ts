function build(h: number, w: number, areas: number[][]) {
  return `${h} ${w} ${areas.length}\n${areas.map((area) => area.join(" ")).join("\n")}`
}

function stretch(random: Random, size: number, longest: number) {
  const from = random(1, size)
  return [from, Math.min(size, from + random(0, longest))]
}

function area(random: Random, h: number, w: number, longest: number) {
  const [a, c] = stretch(random, h, longest)
  const [b, d] = stretch(random, w, longest)
  return [a, b, c, d]
}

function small(random: Random) {
  const h = random(1, 5)
  const w = random(1, 5)
  const longest = random(0, 2)
  return build(h, w, Array.from({ length: random(1, 5) }, () => area(random, h, w, longest)))
}

function large(random: Random) {
  const longest = random(1, 40)
  return build(100, 100, Array.from({ length: 100 }, () => area(random, 100, 100, longest)))
}

function edges(random: Random) {
  const all = Array.from({ length: 100 }, (_, i) => i + 1)
  return [
    "1 1 1\n1 1 1 1",
    "2 2 1\n1 1 2 2",
    "3 3 2\n1 1 1 1\n1 3 1 3",
    "3 3 3\n1 1 3 1\n1 1 3 1\n1 1 3 1",
    "2 2 3\n1 1 2 2\n1 1 1 1\n2 2 2 2",
    "1 100 1\n1 1 1 100",
    build(100, 100, all.map(() => [1, 1, 100, 100])),
    build(100, 100, all.map((i) => [i, 101 - i, i, 101 - i])),
    build(100, 100, all.map((i) => [1, 1, i, i])),
    build(100, 100, all.map((i) => [1, i, 1, 100])),
    build(50, 100, all.map(() => [1, 1, 50, 100])),
    build(100, 100, all.map(() => area(random, 100, 100, 3))),
    build(100, 100, all.map((i) => [Math.ceil(i / 2), 1, Math.ceil(i / 2), 100])),
  ]
}
