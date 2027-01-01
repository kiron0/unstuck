function build(random: Random, n: number, k: number, above: (i: number) => number, length: () => number) {
  const names = Array.from({ length: n + 1 }, (_, i) => i)
  for (let i = n; i > 2; i--) {
    const j = random(2, i)
    ;[names[i], names[j]] = [names[j], names[i]]
  }
  const guests = Array.from({ length: n }, (_, i) => i + 1)
  for (let i = n - 1; i > 0; i--) {
    const j = random(0, i)
    ;[guests[i], guests[j]] = [guests[j], guests[i]]
  }
  const lines: string[] = []
  for (let i = 2; i <= n; i++) {
    const ends = [names[i], names[above(i)]]
    if (random(0, 1)) ends.reverse()
    lines.push(`${ends.join(" ")} ${length()}`)
  }
  return [`${n} ${k}`, guests.slice(0, k).join(" "), ...lines].join("\n")
}

function small(random: Random) {
  const n = random(1, 10)
  const most = [1, 5, 50][random(0, 2)]
  const near = random(1, 10)
  return build(random, n, random(1, Math.min(n, 6)), (i) => random(Math.max(1, i - near), i - 1), () => random(1, most))
}

function large(random: Random) {
  return build(random, 200000, random(100, 200000), (i) => random(Math.max(1, i - 1000), i - 1), () => random(1, 1000000000))
}

function edges(random: Random) {
  const n = 200000
  const top = 1000000000
  return [
    "1 1\n1",
    "2 1\n1\n1 2 5",
    "2 1\n2\n1 2 1000000000",
    "2 2\n2 1\n2 1 7",
    build(random, n, n, (i) => i - 1, () => top),
    build(random, n, 1, (i) => i - 1, () => top),
    build(random, n, n, () => 1, () => top),
    build(random, n, 3, () => 1, () => random(1, top)),
    build(random, n, 1000, (i) => i >> 1, () => random(1, top)),
    build(random, n, 50, (i) => random(1, i - 1), () => random(1, top)),
    build(random, n, 100000, (i) => (i <= n / 2 ? i - 1 : i - n / 2), () => random(1, top)),
    build(random, 50, 7, (i) => random(Math.max(1, i - 6), i - 1), () => random(1, 100)),
    build(random, 50, 6, (i) => random(1, i - 1), () => random(1, 100)),
  ]
}
