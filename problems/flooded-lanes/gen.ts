function build(random: Random, rows: number, cols: number) {
  const wet = random(2, 8)
  const grid = Array.from({ length: rows }, () => Array.from({ length: cols }, () => (random(1, 10) <= wet ? "~" : ".")))
  grid[0][0] = "."
  grid[rows - 1][cols - 1] = "."
  return `${rows} ${cols}\n${grid.map((row) => row.join("")).join("\n")}`
}

function small(random: Random) {
  return build(random, random(1, 5), random(1, 5))
}

function large(random: Random) {
  return build(random, 500, 500)
}

function edges() {
  const draw = (rows: number, cols: number, wet: (r: number, c: number) => boolean) => {
    const corner = (r: number, c: number) => (r === 0 && c === 0) || (r === rows - 1 && c === cols - 1)
    const lines = Array.from({ length: rows }, (_, r) => Array.from({ length: cols }, (_, c) => (!corner(r, c) && wet(r, c) ? "~" : ".")).join(""))
    return `${rows} ${cols}\n${lines.join("\n")}`
  }
  return [
    "1 1\n.",
    "1 2\n..",
    "2 1\n.\n.",
    draw(1, 500, () => true),
    draw(500, 1, () => true),
    draw(500, 500, () => true),
    draw(500, 500, () => false),
    draw(499, 500, (r, c) => r % 2 === 1 && c !== (r % 4 === 1 ? 499 : 0)),
    draw(500, 500, (r, c) => (r + c) % 2 === 1),
  ]
}
