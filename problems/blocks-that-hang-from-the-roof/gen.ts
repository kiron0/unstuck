function hanging(grid: boolean[][]) {
  const kept = grid.map((row) => row.map(() => false))
  const walk: [number, number][] = []
  const visit = (row: number, column: number) => {
    if (!grid[row]?.[column] || kept[row][column]) return
    kept[row][column] = true
    walk.push([row, column])
  }
  grid[0].forEach((_, column) => visit(0, column))
  for (const [row, column] of walk) {
    visit(row - 1, column)
    visit(row + 1, column)
    visit(row, column - 1)
    visit(row, column + 1)
  }
  return kept
}

function build(h: number, w: number, block: (row: number, column: number) => boolean, hits: [number, number][]) {
  const grid = hanging(Array.from({ length: h }, (_, row) => Array.from({ length: w }, (_, column) => block(row, column))))
  const rows = grid.map((row) => row.map((solid) => (solid ? "#" : ".")).join(""))
  return [`${h} ${w} ${hits.length}`, ...rows, ...hits.map(([row, column]) => `${row} ${column}`)].join("\n")
}

function anywhere(random: Random, h: number, w: number, q: number) {
  return Array.from({ length: q }, (): [number, number] => [random(1, h), random(1, w)])
}

function everywhere(h: number, w: number, backwards: boolean) {
  const hits = Array.from({ length: h * w }, (_, i): [number, number] => [Math.floor(i / w) + 1, (i % w) + 1])
  return backwards ? hits.reverse() : hits
}

function small(random: Random) {
  const h = random(1, 5)
  const w = random(1, 5)
  const share = random(50, 95)
  return build(h, w, () => random(1, 100) <= share, anywhere(random, h, w, random(1, 12)))
}

function large(random: Random) {
  return build(200, 200, () => random(1, 100) <= 75, anywhere(random, 200, 200, 40000))
}

function edges(random: Random) {
  const snake = (row: number, column: number) => row % 2 === 0 || column === (row % 4 === 1 ? 199 : 0)
  return [
    build(1, 1, () => true, [[1, 1], [1, 1]]),
    build(1, 1, () => false, [[1, 1]]),
    build(3, 1, () => true, [[2, 1], [3, 1]]),
    build(2, 2, () => true, [[1, 1], [1, 2]]),
    build(200, 200, () => true, everywhere(200, 200, false)),
    build(200, 200, () => true, everywhere(200, 200, true)),
    build(200, 200, (_, column) => column === 100, [[1, 101], [2, 101], [200, 101]]),
    build(200, 200, snake, [[200, 1], [150, 1], [99, 7], [1, 100], [1, 200]]),
    build(200, 200, snake, anywhere(random, 200, 200, 40000)),
    build(200, 200, (row, column) => row === 199 || column === 0, [[50, 1], [1, 1]]),
    build(200, 200, (row, column) => row === 0 || column % 2 === 0, anywhere(random, 200, 200, 40000)),
    build(1, 200, () => true, anywhere(random, 1, 200, 400)),
    build(40, 40, () => random(1, 100) <= 70, anywhere(random, 40, 40, 1500)),
  ]
}
