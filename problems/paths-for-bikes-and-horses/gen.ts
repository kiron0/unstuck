function build(random: Random, n: number, paths: number[][]) {
  const seen = new Set<string>()
  const lines: string[] = []
  for (const [kind, a, b] of paths) {
    const key = `${kind} ${Math.min(a, b)} ${Math.max(a, b)}`
    if (a === b || seen.has(key)) continue
    seen.add(key)
    lines.push(random(0, 1) ? `${kind} ${a} ${b}` : `${kind} ${b} ${a}`)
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
  const n = random(1, 5)
  return build(random, n, list(random(0, 11), () => [random(1, 3), random(1, n), random(1, n)]))
}

function large(random: Random) {
  const n = 60000
  return build(random, n, [
    ...list(n - 1, (i) => [1, i + 2, random(1, i + 1)]),
    ...list(n - 1, (i) => [2, i + 2, random(1, i + 1)]),
    ...list(80000, () => [3, random(1, n), random(1, n)]),
  ])
}

function edges(random: Random) {
  const n = 200000
  return [
    "1 0",
    "2 0",
    "2 1\n3 1 2",
    "2 2\n1 1 2\n2 2 1",
    build(random, n, list(n - 1, (i) => [3, i + 1, i + 2])),
    build(random, n, list(n - 1, (i) => [i === 777 ? 1 : 3, i + 1, i + 2])),
    build(random, n / 2, list(n - 2, (i) => [(i % 2) + 1, (i >> 1) + 1, (i >> 1) + 2])),
    build(random, n / 2, list(n, (i) => [i < n / 2 ? 3 : random(1, 2), i % 2 ? 1 : random(2, n / 2), random(1, n / 2)])),
    build(random, 400, list(n, () => [random(1, 3), random(1, 400), random(1, 400)])),
    build(random, 60000, list(n, () => [random(1, 3), random(1, 60000), random(1, 60000)])),
    build(random, 5, list(11, () => [random(1, 3), random(1, 5), random(1, 5)])),
  ]
}
