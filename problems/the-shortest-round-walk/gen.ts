function shuffled(random: Random, n: number) {
  const names = Array.from({ length: n }, (_, i) => i + 1)
  for (let i = n - 1; i > 0; i--) {
    const j = random(0, i)
    const name = names[i]
    names[i] = names[j]
    names[j] = name
  }
  return names
}

function build(random: Random, n: number, paths: number[][]) {
  const names = shuffled(random, n)
  return [`${n} ${paths.length}`, ...paths.map(([a, b]) => `${names[a]} ${names[b]}`)].join("\n")
}

function park(random: Random, n: number, extra: number, back: number) {
  const paths = Array.from({ length: n - 1 }, (_, i) => [i + 1, random(Math.max(0, i + 1 - back), i)])
  const known = new Set(paths.map(([a, b]) => a * n + b))
  for (let i = 0; i < extra; i++) {
    const a = random(0, n - 1)
    const b = random(0, n - 1)
    if (a <= b || known.has(a * n + b)) continue
    known.add(a * n + b)
    paths.push([a, b])
  }
  return build(random, n, paths)
}

function ring(n: number) {
  return Array.from({ length: n }, (_, i) => [i, (i + 1) % n])
}

function small(random: Random) {
  return park(random, random(2, 9), random(0, 5), random(1, 8))
}

function large(random: Random) {
  return park(random, 2500, 4900, 2500)
}

function edges(random: Random) {
  const n = 2500
  const net = Array.from({ length: n }, (_, i) => i).flatMap((i) => [
    ...(i % 50 < 49 ? [[i, i + 1]] : []),
    ...(i + 50 < n ? [[i, i + 50]] : []),
  ])
  return [
    "2 1\n1 2",
    "3 3\n1 2\n2 3\n3 1",
    build(random, n, ring(n)),
    build(random, n, ring(n - 1)),
    build(random, n, net),
    park(random, n, 0, n),
    park(random, n, 6, n),
    build(random, n, ring(100).concat(ring(98).map(([a, b]) => [a + 100, b + 100]))),
    park(random, 120, 20, 3),
  ]
}
