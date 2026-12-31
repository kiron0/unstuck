function build(n: number, lines: number[][]) {
  return [`${n} ${lines.length}`, ...lines.map((line) => line.join(" "))].join("\n")
}

function list(length: number, line: (i: number) => number[]) {
  return Array.from({ length }, (_, i) => line(i))
}

function mix(random: Random, lines: number[][]) {
  for (let i = lines.length - 1; i > 0; i--) {
    const j = random(0, i)
    const line = lines[i]
    lines[i] = lines[j]
    lines[j] = line
  }
  return lines
}

function small(random: Random) {
  const n = random(1, 8)
  return build(n, list(random(1, 3 * n), () => [random(1, n), random(1, n), random(0, 1)]))
}

function large(random: Random) {
  return build(100000, list(200000, () => [random(1, 100000), random(1, 100000), random(0, 1)]))
}

function edges(random: Random) {
  const n = 100000
  return [
    "1 1\n1 1 0",
    "2 1\n2 1 1",
    "2 2\n1 2 0\n1 2 1",
    build(n, list(n - 1, (i) => [i + 1, i + 2, i % 2])),
    build(n, list(n - 1, (i) => [i + 1, i + 2, 0])),
    build(n, mix(random, [...list(n - 1, (i) => [i + 1, i + 2, 0]), ...list(n - 1, (i) => [i + 2, i + 1, 1])])),
    build(n, mix(random, [...list(n, (i) => [i + 1, ((i + 1) % n) + 1, i % 2]), ...list(n, (i) => [i + 1, i + 1, 1 - (i % 2)])])),
    build(99999, mix(random, [...list(99998, (i) => [i + 1, i + 2, i % 2]), [99999, 1, 0], ...list(99998, (i) => [i + 2, i + 1, 1 - (i % 2)])])),
    build(n, list(n - 1, (i) => [1, i + 2, random(0, 1)])),
    build(n, list(200000, (i) => [random(Math.max(1, (i >> 1) - 4), (i >> 1) + 1), Math.min(n, (i >> 1) + 2), random(0, 1)])),
    build(200, list(400, () => [random(1, 200), random(1, 200), random(0, 1)])),
    build(60, list(150, (i) => [random(Math.max(1, (i % 60) - 3), (i % 60) + 1), random((i % 60) + 1, Math.min(60, (i % 60) + 3)), random(0, 1)])),
  ]
}
