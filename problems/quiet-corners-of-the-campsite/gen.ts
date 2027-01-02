function build(p: number, ranges: number[][]) {
  return `${ranges.length} ${p}\n${ranges.map((range) => range.join(" ")).join("\n")}`
}

function range(random: Random, p: number, longest: number) {
  const from = random(1, p)
  return [from, Math.min(p, from + random(0, longest))]
}

function small(random: Random) {
  const p = random(1, 5)
  const longest = random(0, 3)
  return build(p, Array.from({ length: random(1, 7) }, () => range(random, p, longest)))
}

function large(random: Random) {
  const p = random(20, 200)
  const longest = random(1, 30)
  return build(p, Array.from({ length: 200 }, () => range(random, p, longest)))
}

function edges(random: Random) {
  const all = Array.from({ length: 200 }, (_, i) => i + 1)
  return [
    build(1, [[1, 1]]),
    build(2, [[1, 2], [1, 1]]),
    build(3, [[1, 3], [1, 2], [1, 1]]),
    build(4, [[1, 2], [2, 3], [3, 4], [1, 1], [1, 1]]),
    build(200, [[1, 200]]),
    build(1, all.map(() => [1, 1])),
    build(200, all.map(() => [1, 200])),
    build(200, all.map((i) => [1, 201 - i])),
    build(200, all.map((i) => [i, i])),
    build(200, all.map((i) => (i < 200 ? [i, i + 1] : [1, 1]))),
    build(50, all.map(() => [1, 50])),
    build(200, all.map((i) => (i <= 100 ? [1, 200] : [1, 50]))),
    build(200, all.map(() => range(random, 200, 4))),
  ]
}
