function build(r: number, places: number[][]) {
  const seen = new Set<string>()
  const lines = places.map(([x, y]) => `${x} ${y}`).filter((line) => !seen.has(line) && seen.add(line))
  return [`${lines.length} ${r}`, ...lines].join("\n")
}

function field(random: Random, n: number, r: number, most: number) {
  return build(r, Array.from({ length: n }, () => [random(-most, most), random(-most, most)]))
}

function ring(r: number) {
  const places: number[][] = []
  for (let x = -r; x <= r; x++) {
    for (let y = -r; y <= r; y++) if (x * x + y * y === r * r) places.push([x, y])
  }
  return places
}

function small(random: Random) {
  const most = [2, 5, 12][random(0, 2)]
  return field(random, random(1, 8), random(1, most), most)
}

function large(random: Random) {
  return field(random, 150, random(60, 140), 100)
}

function edges(random: Random) {
  const grid = Array.from({ length: 144 }, (_, i) => [i % 12, Math.floor(i / 12)])
  return [
    "1 1\n-100 100",
    "2 1\n0 0\n2 0",
    "2 1\n0 0\n2 1",
    "2 141\n-100 -100\n100 100",
    "2 142\n-100 -100\n100 100",
    "3 200\n-100 -100\n100 100\n100 -100",
    build(5, ring(5).slice(0, 11)),
    build(65, ring(65)),
    build(85, [...ring(85), ...ring(84), [86, 0], [0, -86]]),
    build(5, grid),
    build(1, grid),
    build(1, grid.map(([x, y]) => [3 * x, 3 * y])),
    build(50, Array.from({ length: 150 }, (_, i) => [i - 75, 0])),
    field(random, 150, 200, 100),
    field(random, 150, 20, 100),
    field(random, 11, 40, 60),
  ]
}
