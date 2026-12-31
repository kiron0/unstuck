function build(random: Random, n: number, pairs: number[][]) {
  const seen = new Set<number>()
  const lines: string[] = []
  for (const [a, b] of pairs) {
    const key = a * (n + 1) + b
    if (a === b || seen.has(key)) continue
    seen.add(key)
    lines.push(`${a} ${b}`)
  }
  for (let i = lines.length - 1; i > 0; i--) {
    const j = random(0, i)
    const line = lines[i]
    lines[i] = lines[j]
    lines[j] = line
  }
  return [`${n} ${lines.length}`, ...lines].join("\n")
}

function list(length: number, pair: (i: number) => number[]) {
  return Array.from({ length }, (_, i) => pair(i))
}

function village(random: Random, n: number, extra: number, wise: number, missing: number, asks: number) {
  return [
    ...list(n, (i) => [i + 1, i + 1 === missing ? i + 1 : wise]),
    ...list(extra, () => [random(1, n), random(1, n)]).filter(([a]) => a !== wise),
    ...list(asks, () => [wise, random(1, n)]),
  ]
}

function small(random: Random) {
  const n = random(1, 7)
  const missing = random(1, 3) === 1 ? random(1, n) : 0
  return build(random, n, village(random, n, random(0, 8), random(1, n), missing, random(1, 3) === 1 ? 1 : 0))
}

function large(random: Random) {
  return build(random, 200000, village(random, 200000, 100000, random(1, 200000), 0, 0))
}

function edges(random: Random) {
  const n = 200000
  return [
    "1 0",
    "2 0",
    "2 1\n2 1",
    build(random, n, village(random, n, 100000, n, 0, 0)),
    build(random, n, village(random, n, 90000, 1, 0, 1)),
    build(random, n, village(random, n, 90000, 77, 78, 0)),
    build(random, n, list(300000, () => [random(1, n), random(1, n)])),
    build(random, 547, list(298662, (i) => [(i % 547) + 1, Math.floor(i / 547) + 1])),
    build(random, 500, village(random, 500, 2000, 250, 0, 0)),
    build(random, 500, village(random, 500, 2000, 250, 0, 1)),
  ]
}
