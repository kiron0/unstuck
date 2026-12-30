function build(rows: string[]) {
  return [`${rows.length} ${rows[0].length}`, ...rows].join("\n")
}

function draw(h: number, w: number, wet: (row: number, column: number) => boolean) {
  return build(Array.from({ length: h }, (_, row) => Array.from({ length: w }, (_, column) => (wet(row, column) ? "." : "#")).join("")))
}

function small(random: Random) {
  const part = random(20, 80)
  return draw(random(1, 8), random(1, 8), () => random(1, 100) <= part)
}

function large(random: Random) {
  return draw(1000, 1000, (row, column) => row && column && row < 999 && column < 999 ? random(1, 100) <= 58 : random(1, 100) <= 10)
}

function edges(random: Random) {
  const snake = (row: number, column: number) =>
    row > 0 && row < 998 && column > 0 && column < 999 && (row % 2 === 1 || column === (row % 4 ? 998 : 1))
  return [
    draw(1, 1, () => true),
    draw(1, 1000, (_, column) => column % 2 === 0),
    draw(1000, 1000, () => true),
    draw(1000, 1000, (row, column) => row > 0 && column > 0 && row < 999 && column < 999),
    draw(1000, 1000, snake),
    draw(1000, 1000, (row, column) => (row + column) % 2 === 0),
    draw(30, 33, () => random(1, 100) <= 55),
  ]
}
