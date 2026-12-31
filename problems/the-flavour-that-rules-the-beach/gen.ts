function build(random: Random, n: number, q: number, flavour: (i: number) => number, shortest: number) {
  const vans = Array.from({ length: n }, (_, i) => flavour(i))
  const walks = Array.from({ length: q }, () => {
    const a = random(1, n - shortest + 1)
    return `${a} ${random(a + shortest - 1, n)}`
  })
  return [`${n} ${q}`, vans.join(" "), ...walks].join("\n")
}

function small(random: Random) {
  const kinds = random(1, 4)
  return build(random, random(1, 12), random(1, 8), () => random(1, kinds), 1)
}

function large(random: Random) {
  return build(random, 100000, 100000, () => (random(1, 100) <= 50 ? 77777 : random(1, 100000)), 1)
}

function edges(random: Random) {
  const n = 100000
  return [
    "1 1\n100000\n1 1",
    "2 3\n5 5\n1 2\n1 1\n2 2",
    build(random, n, n, () => n, n / 2),
    build(random, n, n, (i) => i + 1, 1),
    build(random, n, n, (i) => (i % 2) + 1, 1),
    build(random, n, n, (i) => (i < n / 2 ? 3 : 4), 33333),
    build(random, n, n, (i) => (i % 2 ? 9 : random(1, n)), 1),
    build(random, n, n, (i) => (Math.floor(i / 300) % 2 ? 65535 : 65536), 100),
    build(random, n, n, () => random(1, 3), 1),
    build(random, 65537, n, () => (random(1, 5) <= 3 ? 1 : 2), 1),
    build(random, 2000, 2000, () => random(1, 2), 1),
    build(random, 2000, 2000, (i) => 1 + Math.floor(i / 40), 1),
  ]
}
