function build(rows: number, columns: number, tree: (r: number, c: number) => boolean) {
  const yard = Array.from({ length: rows }, (_, r) => Array.from({ length: columns }, (_, c) => (tree(r, c) ? "#" : ".")).join(""))
  return `${rows} ${columns}\n${yard.join("\n")}`
}

function planted(random: Random, rows: number, columns: number, pairs: number) {
  const trees = new Set<number>()
  for (let i = 0; i < pairs; i++) {
    const [r, c] = [random(0, rows - 1), random(0, columns - 1)]
    const across = random(0, 1)
    if (r + 1 - across >= rows || c + across >= columns) continue
    trees.add(r * columns + c)
    trees.add((r + 1 - across) * columns + c + across)
  }
  return build(rows, columns, (r, c) => trees.has(r * columns + c))
}

function small(random: Random) {
  const [rows, columns] = [random(1, 5), random(1, 5)]
  if (random(0, 3) === 0) return build(rows, columns, () => random(0, 3) === 0)
  return planted(random, rows, columns, random(0, 3))
}

function large(random: Random) {
  return planted(random, 500, 10, 100)
}

function edges(random: Random) {
  return [
    "1 1\n#",
    "1 1\n.",
    "2 1\n.\n.",
    "1 2\n..",
    build(500, 10, () => false),
    build(499, 9, () => false),
    build(500, 9, () => false),
    build(500, 1, () => false),
    build(500, 10, () => true),
    build(500, 10, (r, c) => r === 499 && c === 9),
    build(6, 6, () => false),
    build(4, 9, () => false),
    build(9, 4, (r, c) => r === 4 && (c === 1 || c === 2)),
    planted(random, 5, 8, 4),
    planted(random, 8, 5, 5),
  ]
}
