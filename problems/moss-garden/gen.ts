function build(random: Random, rows: number, cols: number, stones: number, moss: number) {
  const garden: string[][] = Array.from({ length: rows }, () => Array.from({ length: cols }, () => (random(1, 100) <= stones ? "#" : ".")))
  for (let i = 0; i < moss; i++) garden[random(0, rows - 1)][random(0, cols - 1)] = "M"
  return `${rows} ${cols}\n${garden.map((row) => row.join("")).join("\n")}`
}

function small(random: Random) {
  return build(random, random(1, 6), random(1, 6), random(0, 35), random(1, 3))
}

function large(random: Random) {
  return build(random, 500, 500, 0, 5)
}

function edges(random: Random) {
  const draw = (rows: number, cols: number, plot: (r: number, c: number) => string) =>
    `${rows} ${cols}\n${Array.from({ length: rows }, (_, r) => Array.from({ length: cols }, (_, c) => plot(r, c)).join("")).join("\n")}`
  return [
    "1 1\nM",
    "1 2\nM.",
    "1 3\nM#.",
    "2 2\nM#\n#M",
    draw(500, 500, () => "M"),
    draw(500, 500, (r, c) => (r + c ? "." : "M")),
    draw(500, 500, (r, c) => ((r + c) % 998 ? "." : "M")),
    draw(1, 500, (_, c) => (c ? "." : "M")),
    draw(500, 1, (r) => (r === 250 ? "M" : ".")),
    draw(499, 500, (r, c) => (r + c === 0 ? "M" : r % 2 && c !== (r % 4 === 1 ? 499 : 0) ? "#" : ".")),
    draw(500, 500, (r, c) => (r + c === 0 ? "M" : (r + c) % 2 ? "#" : ".")),
    build(random, 500, 500, 30, 100),
  ]
}
