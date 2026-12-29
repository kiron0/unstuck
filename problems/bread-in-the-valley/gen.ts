function list<Item>(length: number, item: (i: number) => Item) {
  return Array.from({ length }, (_, i) => item(i))
}

function build(random: Random, n: number, q: number, near: (i: number) => number, length: () => number, share = 2) {
  const names = list(n, (i) => i + 1)
  for (let i = n - 1; i > 0; i--) {
    const j = random(0, i)
    ;[names[i], names[j]] = [names[j], names[i]]
  }
  const roads = list(n - 1, (i) => {
    const pair = [names[i + 1], names[near(i + 1)]]
    return `${(random(0, 1) ? pair : pair.reverse()).join(" ")} ${length()}`
  })
  const events = list(q, (i) => `${i === q - 1 || random(1, share) > 1 ? 2 : 1} ${random(1, n)}`)
  return [`${n} ${q}`, ...roads, ...events].join("\n")
}

function small(random: Random) {
  const most = random(0, 1) ? 3 : 1000
  const back = random(1, 9)
  return build(random, random(1, 12), random(1, 10), (i) => random(Math.max(0, i - back), i - 1), () => random(1, most))
}

function large(random: Random) {
  return build(random, 100000, 100000, (i) => random(0, i - 1), () => random(1, 1000))
}

function edges(random: Random) {
  const n = 100000
  const any = () => random(1, 1000)
  return [
    "1 2\n1 1\n2 1",
    "2 3\n2 1 1000\n2 2\n1 2\n2 2",
    build(random, n, n, (i) => i - 1, () => 1000, 1000),
    build(random, n, n, () => 0, any, 50),
    build(random, n, n, (i) => (i - 1) >> 1, any, 20),
    build(random, n, n, (i) => (i < n / 2 ? i - 1 : i - n / 2), any, 1000),
    build(random, 900, 900, (i) => i - 1, any, 60),
    build(random, 900, 900, (i) => random(Math.max(0, i - 5), i - 1), any, 60),
    build(random, 900, 900, (i) => random(0, i - 1), any, 30),
  ]
}
