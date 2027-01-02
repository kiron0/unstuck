function build(h: number, w: number, free: (row: number, column: number) => boolean) {
  const rows = Array.from({ length: h }, (_, row) => Array.from({ length: w }, (_, column) => (free(row, column) ? "." : "#")).join(""))
  return `${h} ${w}\n${rows.join("\n")}`
}

function small(random: Random) {
  const h = random(1, 4)
  const w = random(1, h === 4 ? 3 : 4)
  const share = random(40, 95)
  return build(h, w, () => random(1, 100) <= share)
}

function large(random: Random) {
  return build(100, 100, () => random(1, 100) <= 70)
}

function edges(random: Random) {
  return [
    "1 1\n.",
    "1 1\n#",
    "1 3\n.#.",
    "3 1\n.\n#\n.",
    "2 2\n.#\n#.",
    build(100, 100, () => true),
    build(100, 100, () => false),
    build(1, 100, () => true),
    build(100, 1, (row) => row % 2 === 0),
    build(100, 100, (row, column) => (row + column) % 2 === 0),
    build(100, 100, (row, column) => row === column || row === column + 1),
    build(100, 100, (row, column) => row % 2 === 0 || column % 7 === 3),
    build(100, 100, (row, column) => (row + 2 * column) % 5 !== 0),
    build(100, 100, () => random(1, 100) <= 50),
    build(100, 100, () => random(1, 100) <= 92),
  ]
}
