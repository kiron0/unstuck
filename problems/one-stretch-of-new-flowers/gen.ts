function build(m: number, flowers: number[]) {
  return `${flowers.length} ${m}\n${flowers.join(" ")}`
}

function list(length: number, kind: (i: number) => number) {
  return Array.from({ length }, (_, i) => kind(i))
}

function mixed(random: Random, flowers: number[]) {
  for (let i = flowers.length - 1; i > 0; i--) {
    const j = random(0, i)
    ;[flowers[i], flowers[j]] = [flowers[j], flowers[i]]
  }
  return flowers
}

function small(random: Random) {
  const m = random(1, 4)
  const n = m * random(1, 4)
  const flowers = mixed(random, list(n, (i) => (i % m) + 1))
  const changes = random(0, n)
  for (let i = 0; i < changes; i++) flowers[random(0, n - 1)] = random(1, m)
  return build(m, flowers)
}

function large(random: Random) {
  return build(4, list(200000, () => random(1, 4)))
}

function edges(random: Random) {
  const n = 200000
  return [
    "1 1\n1",
    "2 2\n1 2",
    "2 2\n2 2",
    build(1, list(n, () => 1)),
    build(2, list(n, () => 1)),
    build(n, list(n, () => 1)),
    build(n, list(n, (i) => i + 1)),
    build(n, list(n, (i) => (i === n - 1 ? 1 : i + 1))),
    build(4, list(n, (i) => (i % 4) + 1)),
    build(4, list(n, (i) => Math.floor((4 * i) / n) + 1)),
    build(4, list(n, (i) => (i < 10 || i >= n - 10 ? 1 : (i % 4) + 1))),
    build(n / 2, list(n, () => random(1, n / 2))),
    build(1000, mixed(random, list(n, (i) => (i < 300 ? 7 : (i % 1000) + 1)))),
    build(5, list(180, () => random(1, random(2, 5)))),
  ]
}
