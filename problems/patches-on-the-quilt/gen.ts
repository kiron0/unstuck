function build(r: number, c: number, coloured: (row: number, column: number) => boolean) {
  const rows = Array.from({ length: r }, (_, row) => Array.from({ length: c }, (_, column) => (coloured(row, column) ? "#" : ".")).join(""))
  if (!rows.some((row) => row.includes("#"))) rows[0] = `#${rows[0].slice(1)}`
  return [`${r} ${c}`, ...rows].join("\n")
}

function small(random: Random) {
  const share = random(20, 65)
  return build(random(1, 10), random(1, 10), () => random(1, 100) <= share)
}

function large(random: Random) {
  return build(500, 500, () => random(1, 100) <= 45)
}

function edges(random: Random) {
  return [
    "1 1\n#",
    "1 5\n#.##.",
    build(500, 500, () => true),
    build(500, 500, (row, column) => (row + column) % 2 === 0),
    build(500, 500, (row, column) => row % 2 === 0 || column === (row % 4 === 1 ? 0 : 499)),
    build(500, 500, (row) => row % 2 === 0),
    build(500, 500, () => random(1, 100) <= 60),
    build(500, 500, () => random(1, 100) <= 25),
    build(1, 500, () => random(0, 4) > 0),
    build(500, 1, () => random(0, 4) > 0),
    build(31, 31, () => random(1, 100) <= 40),
    build(31, 31, () => random(1, 100) <= 55),
    build(31, 31, (row, column) => row % 3 < 2 && column % 5 < 4 && random(0, 9) > 0),
  ]
}
