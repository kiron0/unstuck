function build(random: Random, n: number, lanes: number[][], gift: () => number) {
  const names = Array.from({ length: n + 1 }, (_, i) => i)
  for (let i = n; i > 1; i--) {
    const j = random(1, i)
    ;[names[i], names[j]] = [names[j], names[i]]
  }
  const lines = lanes.filter(([a, b]) => a !== b).map(([a, b]) => `${names[a]} ${names[b]}`)
  return [`${n} ${lines.length}`, Array.from({ length: n }, gift).join(" "), ...lines].join("\n")
}

function list(length: number, lane: (i: number) => number[]) {
  return Array.from({ length }, (_, i) => lane(i))
}

function small(random: Random) {
  const n = random(1, 8)
  const most = [3, 20, 1000][random(0, 2)]
  return build(random, n, list(random(0, 2 * n), () => [random(1, n), random(1, n)]), () => random(1, most))
}

function large(random: Random) {
  const n = 200000
  const near = () => {
    const a = random(1, n)
    return [a, Math.min(n, Math.max(1, a + random(-3, 12)))]
  }
  return build(random, n, list(300000, near), () => random(1, 1000000000))
}

function edges(random: Random) {
  const n = 200000
  const top = 1000000000
  return [
    "1 0\n7",
    "2 1\n3 4\n1 2",
    "2 2\n3 4\n1 2\n2 1",
    "3 3\n5 1 1\n2 1\n3 1\n2 1",
    build(random, n, [], () => random(1, top)),
    build(random, n, list(n, (i) => [i + 1, ((i + 1) % n) + 1]), () => top),
    build(random, n, list(n - 1, (i) => [i + 1, i + 2]), () => top),
    build(random, n, list(n - 1, (i) => [1, i + 2]), () => random(1, top)),
    build(random, n, list(n - 1, (i) => [i + 2, 1]), () => random(1, top)),
    build(random, n, list(300000, () => [random(1, n), random(1, n)]), () => random(1, top)),
    build(random, n, list(300000, (i) => [1 + (i % 1000), 1 + ((i * 7 + Math.floor(i / 1000)) % 1000)]), () => random(1, top)),
    build(random, n, list(299990, (i) => {
      const a = 1 + Math.floor(i / 3) * 2
      return [[a, a + 1], [a + 1, a], [a + 1, Math.min(n, a + 2)]][i % 3]
    }), () => random(1, top)),
    build(random, 10, list(16, () => [random(1, 10), random(1, 10)]), () => random(1, 50)),
  ]
}
