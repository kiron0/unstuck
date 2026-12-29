function build(rows: number, cols: number, k: number, block: (r: number, c: number) => number) {
  const lines = Array.from({ length: rows }, (_, r) => Array.from({ length: cols }, (_, c) => block(r, c)).join(" "))
  return `${rows} ${cols} ${k}\n${lines.join("\n")}`
}

function small(random: Random) {
  const most = random(1, 4)
  return build(random(1, 5), random(1, 5), random(-3, 5), () => random(-most, most))
}

function large(random: Random) {
  return build(200, 200, 1234, () => random(-1000000, 1000000))
}

function edges(random: Random) {
  const M = 1000000
  return [
    "1 1 0\n0",
    "1 1 7\n-7",
    "1 5 0\n0 0 0 0 0",
    build(200, 200, 0, () => 0),
    build(200, 200, 1000000000, () => M),
    build(200, 200, -1000000000, () => -M),
    build(200, 200, 3, () => random(-2, 2)),
    build(1, 200, 0, (_, c) => (c % 2 ? 1 : -1)),
    build(200, 1, 5, () => random(0, 1)),
    build(40, 45, 4, () => random(-3, 3)),
    build(10, 190, 0, () => random(-1, 1)),
    build(44, 40, M, (r, c) => ((r + c) % 3 ? M : -M)),
  ]
}
