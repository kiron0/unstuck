function cross(a: number[], b: number[], c: number[]) {
  return (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
}

function hull(points: number[][]) {
  points.sort((a, b) => a[0] - b[0] || a[1] - b[1])
  const half = (row: number[][]) => {
    const line: number[][] = []
    for (const point of row) {
      while (line.length > 1 && cross(line[line.length - 2], line[line.length - 1], point) <= 0) line.pop()
      line.push(point)
    }
    return line.slice(0, -1)
  }
  return [...half(points), ...half([...points].reverse())]
}

function lake(random: Random, n: number, size: number) {
  for (;;) {
    const corners = hull(Array.from({ length: n }, () => [random(-size, size), random(-size, size)]))
    if (corners.length > 2) return corners
  }
}

function common(a: number, b: number): number {
  return b ? common(b, a % b) : a
}

function round(quarter: number) {
  const steps: number[][] = []
  for (let sum = 1; steps.length < quarter; sum++) {
    for (let x = 1; x <= sum && steps.length < quarter; x++) if (common(x, sum - x) === 1) steps.push([x, sum - x])
  }
  steps.sort((a, b) => a[1] * b[0] - b[1] * a[0])
  const corners: number[][] = []
  let x = 0
  let y = -steps.reduce((sum, [a, b]) => sum + a + b, 0) / 2
  y = Math.trunc(y)
  for (let turn = 0; turn < 4; turn++) {
    for (const [a, b] of steps) {
      const [dx, dy] = [[a, b], [-b, a], [-a, -b], [b, -a]][turn]
      corners.push([x, y])
      x += dx
      y += dy
    }
  }
  return corners
}

function build(random: Random, corners: number[][], skaters: number[][]) {
  const start = random(0, corners.length - 1)
  const rows = [[corners.length, skaters.length], ...corners.slice(start), ...corners.slice(0, start), ...skaters]
  return rows.map((row) => row.join(" ")).join("\n")
}

function near(random: Random, corners: number[][], q: number) {
  return Array.from({ length: q }, () => {
    const i = random(0, corners.length - 1)
    const [a, b] = [corners[i], corners[(i + 1) % corners.length]]
    const kind = random(0, 3)
    if (kind === 0) return a
    if (kind === 1) return [Math.floor((a[0] + b[0]) / 2), Math.floor((a[1] + b[1]) / 2)]
    if (kind === 2) return [a[0] + random(-2, 2), a[1] + random(-2, 2)]
    return [2 * b[0] - a[0], 2 * b[1] - a[1]]
  })
}

function anywhere(random: Random, q: number, size: number) {
  return Array.from({ length: q }, () => [random(-size, size), random(-size, size)])
}

function small(random: Random) {
  const size = random(2, 8)
  return build(random, lake(random, random(3, 12), size), anywhere(random, random(1, 9), size + 1))
}

function large(random: Random) {
  return build(random, round(25000), anywhere(random, 100000, 6000000))
}

function edges(random: Random) {
  const top = 10000000
  const big = round(25000)
  const square = [[-top, -top], [top, -top], [top, top], [-top, top]]
  const thin = [[-top, -top], [top, top - 1], [top, top]]
  const middle = lake(random, 3000, 1000)
  const few = round(250)
  const clip = (points: number[][]) => points.map((point) => point.map((value) => Math.max(-top, Math.min(top, value))))
  return [
    "3 1\n0 0\n1 0\n0 1\n0 0",
    build(random, big, near(random, big, 100000)),
    build(random, big, big),
    build(random, square, anywhere(random, 100000, top)),
    build(random, square, clip(near(random, square, 2000))),
    build(random, thin, clip(near(random, thin, 2000))),
    build(random, middle, near(random, middle, 3000)),
    build(random, few, near(random, few, 3000)),
    build(random, few, anywhere(random, 3000, 4000)),
  ]
}
