function build(random: Random, n: number, m: number, k: number, bus: (i: number) => number[], start = 1, goal = n) {
  const names = Array.from({ length: n + 1 }, (_, i) => i)
  for (let i = n; i > 1; i--) {
    const j = random(1, i)
    ;[names[i], names[j]] = [names[j], names[i]]
  }
  const lines = Array.from({ length: m }, (_, i) => {
    const [a, other, price] = bus(i)
    const b = other === a ? (a % n) + 1 : other
    return `${names[a]} ${names[b]} ${price}`
  })
  return [`${n} ${m} ${names[start]} ${names[goal]} ${k}`, ...lines].join("\n")
}

function small(random: Random) {
  const n = random(2, 6)
  const most = [3, 15, 100][random(0, 2)]
  return build(random, n, random(1, 11), random(1, 5), () => [random(1, n), random(1, n), random(1, most)])
}

function large(random: Random) {
  return build(random, 2000, 10000, 300, () => {
    const a = random(1, 2000)
    return [a, Math.min(2000, Math.max(1, a + random(-5, 12))), random(1, 1000000000)]
  })
}

function edges(random: Random) {
  const n = 2000
  const top = 1000000000
  const chain = (i: number) => (i < n - 1 ? [i + 1, i + 2, 1] : [random(1, n - 20), 0, 0])
  const jumps = (size: number) => (i: number) => {
    const [a, b, price] = chain(i)
    return b > 0 ? [a, b, price] : [a, a + random(2, size), random(5, 400)]
  }
  return [
    "2 1 1 2 1\n1 2 5",
    "2 1 1 2 300\n2 1 5",
    "3 3 1 3 1\n1 2 1\n2 3 1\n1 3 1000000000",
    "3 3 1 3 2\n1 2 1\n2 3 1\n1 3 1000000000",
    build(random, 301, 300, 300, (i) => [i + 1, i + 2, top]),
    build(random, 302, 301, 300, (i) => [i + 1, i + 2, top]),
    build(random, n, 10000, 299, jumps(19)),
    build(random, n, 10000, 120, jumps(20)),
    build(random, n, 10000, 300, () => [random(1, n), random(1, n), random(1, top)]),
    build(random, 100, 10000, 300, () => [random(1, 100), random(1, 100), random(1, top)]),
    build(random, 100, 10000, 2, () => [random(1, 100), random(1, 100), random(1, top)]),
    build(random, 2, 10000, 1, () => [random(1, 2), random(1, 2), random(1, top)]),
  ]
}
