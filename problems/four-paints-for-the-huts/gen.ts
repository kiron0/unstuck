function build(random: Random, n: number, wishes: number[][]) {
  const count = new Int32Array(n + 1)
  const seen = new Set<number>()
  const lines: string[] = []
  for (const [a, b] of wishes) {
    const key = Math.min(a, b) * (n + 1) + Math.max(a, b)
    if (a === b || seen.has(key) || count[a] === 3 || count[b] === 3) continue
    seen.add(key)
    count[a]++
    count[b]++
    lines.push(random(0, 1) ? `${a} ${b}` : `${b} ${a}`)
  }
  for (let i = lines.length - 1; i > 0; i--) {
    const j = random(0, i)
    const line = lines[i]
    lines[i] = lines[j]
    lines[j] = line
  }
  return [`${n} ${lines.length}`, ...lines].join("\n")
}

function list(length: number, path: (i: number) => number[]) {
  return Array.from({ length }, (_, i) => path(i))
}

function small(random: Random) {
  const n = random(1, 7)
  return build(random, n, list(random(0, 16), () => [random(1, n), random(1, n)]))
}

function large(random: Random) {
  return build(random, 200000, list(900000, () => [random(1, 200000), random(1, 200000)]))
}

function edges(random: Random) {
  const n = 200000
  const four = [[1, 2], [1, 3], [1, 4], [2, 3], [2, 4], [3, 4]]
  return [
    "1 0",
    "2 1\n2 1",
    build(random, 4, four),
    build(random, n, list(n * 1.5, (i) => four[i % 6].map((hut) => hut + 4 * Math.floor(i / 6)))),
    build(random, n, list(n, (i) => [i + 1, ((i + 1) % n) + 1])),
    build(random, n - 1, list(n - 1, (i) => [i + 1, ((i + 1) % (n - 1)) + 1])),
    build(random, n, [...list(n, (i) => [i + 1, ((i + 1) % n) + 1]), ...list(n / 2, (i) => [i + 1, i + 1 + n / 2])]),
    build(random, n, list(n - 1, (i) => [i + 2, Math.max(1, (i + 2) >> 1)])),
    build(random, n, list(100000, () => [random(1, n), random(1, n)])),
    build(random, n, []),
    build(random, 7, list(60, () => [random(1, 7), random(1, 7)])),
  ]
}
