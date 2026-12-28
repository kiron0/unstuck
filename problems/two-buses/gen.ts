function build(random: Random, n: number, m: number, fair: boolean) {
  const side = Array.from({ length: n + 1 }, () => random(0, 1))
  side[1] = 0
  side[2] = 1
  const lines = [`${n} ${m}`]
  while (lines.length <= m) {
    const a = random(1, n)
    const b = ((a + random(1, n - 1) - 1) % n) + 1
    if (!fair || side[a] !== side[b]) lines.push(`${a} ${b}`)
  }
  return lines.join("\n")
}

function small(random: Random) {
  return build(random, random(2, 9), random(1, 9), random(0, 3) > 0)
}

function large(random: Random) {
  return build(random, 100000, 200000, true)
}

function edges(random: Random) {
  const n = 100000
  const list = (m: number, quarrel: (i: number) => string) => `${n} ${m}\n${Array.from({ length: m }, (_, i) => quarrel(i + 1)).join("\n")}`
  return [
    "2 1\n1 2",
    "3 1\n2 3",
    "3 2\n1 2\n1 3",
    "3 3\n1 2\n2 3\n3 1",
    "2 3\n1 2\n2 1\n1 2",
    list(n - 1, (i) => `${i} ${i + 1}`),
    list(n, (i) => `${i} ${(i % n) + 1}`),
    list(n - 1, (i) => `${(i % (n - 1)) + 1} ${((i + 1) % (n - 1)) + 1}`),
    list(n - 1, (i) => `1 ${i + 1}`),
    list(n / 2, (i) => `${2 * i} ${2 * i - 1}`),
    build(random, n, 60000, true),
    build(random, 600, 200000, true),
  ]
}
