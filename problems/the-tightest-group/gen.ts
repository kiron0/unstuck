function build(random: Random, n: number, friends: number[][]) {
  const names = Array.from({ length: n + 1 }, (_, i) => i)
  for (let i = n; i > 1; i--) {
    const j = random(1, i)
    ;[names[i], names[j]] = [names[j], names[i]]
  }
  const seen = new Set<string>()
  for (const [a, b] of friends) if (a !== b) seen.add(`${Math.min(names[a], names[b])} ${Math.max(names[a], names[b])}`)
  const lines = [...seen].slice(0, 1000)
  return [`${n} ${lines.length}`, ...lines].join("\n")
}

function list(length: number, pair: (i: number) => number[]) {
  return Array.from({ length }, (_, i) => pair(i))
}

function full(from: number, to: number) {
  const pairs: number[][] = []
  for (let a = from; a <= to; a++) for (let b = a + 1; b <= to; b++) pairs.push([a, b])
  return pairs
}

function small(random: Random) {
  const n = random(1, 9)
  const core = random(1, n)
  const wide = list(random(0, 2 * n), () => [random(1, n), random(1, n)])
  return build(random, n, [...wide, ...list(random(0, 2 * core), () => [random(1, core), random(1, core)])])
}

function large(random: Random) {
  return build(random, 100, list(1100, () => [random(1, 100), random(1, 100)]))
}

function edges(random: Random) {
  return [
    "1 0",
    "100 0",
    "2 1\n1 2",
    "4 4\n1 2\n2 3\n1 3\n3 4",
    build(random, 100, list(99, (i) => [i + 1, i + 2])),
    build(random, 100, list(99, (i) => [1, i + 2])),
    build(random, 100, list(100, (i) => [i + 1, ((i + 1) % 100) + 1])),
    build(random, 45, full(1, 45)),
    build(random, 100, full(1, 45)),
    build(random, 100, [...full(1, 20), ...list(300, () => [random(1, 100), random(1, 100)])]),
    build(random, 100, [...full(1, 6), ...full(7, 13), ...full(14, 21), ...full(22, 30), ...list(70, (i) => [i + 30, i + 31])]),
    build(random, 100, list(900, () => [random(1, random(1, 100)), random(1, random(1, 100))])),
    build(random, 100, list(1000, (i) => [random(1, 20), 21 + (i % 80)])),
    build(random, 14, list(40, () => [random(1, 14), random(1, random(3, 14))])),
  ]
}
