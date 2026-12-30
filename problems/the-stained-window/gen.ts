function build(r: number, c: number, sign: (row: number, column: number) => string) {
  const rows = Array.from({ length: r }, (_, row) => Array.from({ length: c }, (_, column) => sign(row, column)).join(""))
  return [`${r} ${c}`, ...rows].join("\n")
}

function small(random: Random) {
  const empty = random(0, 60)
  return build(random(1, 7), random(1, 7), () => (random(1, 100) <= empty ? "." : random(0, 1) ? "/" : "\\"))
}

function large(random: Random) {
  return build(500, 500, () => (random(1, 100) <= 20 ? "." : random(0, 1) ? "/" : "\\"))
}

function edges(random: Random) {
  const slanted = () => (random(0, 1) ? "/" : "\\")
  return [
    "1 1\n.",
    "1 1\n/",
    "1 1\n\\",
    build(500, 500, () => "."),
    build(500, 500, () => "/"),
    build(500, 500, () => "\\"),
    build(500, 500, (row, column) => ((row + column) % 2 ? "\\" : "/")),
    build(500, 500, slanted),
    build(1, 500, slanted),
    build(500, 1, slanted),
    build(100, 100, (row, column) => ((row < 50) === (column < 50) ? "/" : "\\")),
    build(100, 100, (row, column) => ((row < 50) === (column < 50) ? "\\" : "/")),
    build(100, 100, (row, column) => ((row + column) % 2 ? "/" : "\\")),
    build(100, 100, () => (random(0, 3) ? "." : slanted())),
  ]
}
