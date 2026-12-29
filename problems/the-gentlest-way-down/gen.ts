function build(rows: number, cols: number, height: (r: number, c: number) => number) {
  const lines = Array.from({ length: rows }, (_, r) => Array.from({ length: cols }, (_, c) => height(r, c)).join(" "))
  return `${rows} ${cols}\n${lines.join("\n")}`
}

function small(random: Random) {
  const most = [2, 6, 30, 1000000][random(0, 3)]
  return build(random(1, 6), random(1, 6), () => random(1, most))
}

function large(random: Random) {
  return build(400, 400, () => random(1, 1000000))
}

function edges(random: Random) {
  const M = 1000000
  const snake = (r: number, c: number) => (r % 2 === 0 || c === (r % 4 === 1 ? 399 : 0) ? 1 + ((r * 7 + c) % 2) : M)
  return [
    "1 1\n5",
    "1 2\n1 1000000",
    "2 1\n4\n4",
    build(400, 400, () => 9),
    build(399, 400, snake),
    build(400, 400, (r, c) => (r + c + 1) * 1000),
    build(400, 400, (r, c) => ((r + c) % 2 ? 1 : M)),
    build(1, 400, () => random(1, M)),
    build(400, 400, () => random(1, 12)),
    build(30, 30, () => random(1, 40)),
    build(30, 30, () => random(1, M)),
    build(25, 30, (r, c) => Math.min(M, 1 + r * c * random(0, 3))),
  ]
}
