function build(random: Random, n: number, q: number, width: number) {
  const events = Array.from({ length: q }, (_, i) => {
    const a = random(1, n)
    const b = Math.min(n, a + random(0, width))
    return `${i === q - 1 ? 2 : random(1, 2)} ${a} ${b}`
  })
  return `${n} ${q}\n${events.join("\n")}`
}

function same(n: number, q: number, event: (i: number) => number[]) {
  return `${n} ${q}\n${Array.from({ length: q }, (_, i) => event(i).join(" ")).join("\n")}`
}

function small(random: Random) {
  const n = random(1, 12)
  return build(random, n, random(1, 12), random(0, n))
}

function large(random: Random) {
  return build(random, 100000, 100000, 100000)
}

function edges(random: Random) {
  const n = 100000
  return [
    "1 1\n2 1 1",
    "1 2\n1 1 1\n2 1 1",
    same(n, n, (i) => [i === n - 1 ? 2 : 1, 1, n]),
    same(n, n, (i) => [(i % 2) + 1, 2, n - 1]),
    same(n, n, (i) => (i % 2 ? [2, 1, n] : [1, i + 1, i + 1])),
    same(n, n, (i) => (i < n / 2 ? [1, i + 1, n - i] : [2, i - n / 2 + 1, n / 2 + 1])),
    build(random, n, n, 10),
    build(random, 4000, 4000, 4000),
    build(random, 4000, 4000, 30),
    build(random, 4096, 4000, 1000),
    build(random, 7, 100000, 7),
  ]
}
