function build(n: number, parent: (hut: number) => number, names: number[]) {
  const paths = Array.from({ length: n - 1 }, (_, i) => [names[i + 1], names[parent(i + 2) - 1]])
  return [String(n), ...paths.map((path) => path.join(" "))].join("\n")
}

function row(n: number) {
  return Array.from({ length: n }, (_, i) => i + 1)
}

function mixed(random: Random, n: number) {
  const names = row(n)
  for (let i = n - 1; i > 0; i--) {
    const j = random(0, i)
    const name = names[i]
    names[i] = names[j]
    names[j] = name
  }
  return names
}

function small(random: Random) {
  const n = random(1, 12)
  const reach = random(1, n)
  return build(n, (hut) => random(Math.max(1, hut - reach), hut - 1), mixed(random, n))
}

function large(random: Random) {
  const n = 200000
  return build(n, (hut) => random(Math.max(1, hut - 100), hut - 1), mixed(random, n))
}

function edges(random: Random) {
  const n = 200000
  return [
    build(1, () => 1, row(1)),
    build(2, () => 1, row(2)),
    build(3, () => 1, row(3)),
    build(7, (hut) => Math.max(1, hut - 2), row(7)),
    build(n, (hut) => hut - 1, row(n)),
    build(n, (hut) => hut - 1, mixed(random, n)),
    build(n, () => 1, row(n)),
    build(n, () => 1, mixed(random, n)),
    build(n, (hut) => Math.max(1, hut - 2), row(n)),
    build(n, (hut) => Math.max(1, hut - 3), mixed(random, n)),
    build(n, (hut) => Math.floor(hut / 2), row(n)),
    build(n, (hut) => random(1, hut - 1), mixed(random, n)),
    build(n, (hut) => (hut <= n / 2 ? hut - 1 : random(1, n / 2)), mixed(random, n)),
    build(150, (hut) => random(Math.max(1, hut - 6), hut - 1), mixed(random, 150)),
  ]
}
