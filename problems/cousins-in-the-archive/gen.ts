function build(random: Random, above: number[], questions: (n: number) => number[][], mixed = true) {
  const n = above.length
  const names = Array.from({ length: n }, (_, i) => i + 1)
  for (let i = n - 1; mixed && i > 0; i--) {
    const j = random(0, i)
    ;[names[i], names[j]] = [names[j], names[i]]
  }
  const parents = new Array<number>(n).fill(0)
  above.forEach((parent, i) => (parents[names[i] - 1] = parent < 0 ? 0 : names[parent]))
  const asked = questions(n).map(([v, p]) => `${names[v]} ${p}`)
  return [`${n} ${asked.length}`, parents.join(" "), ...asked].join("\n")
}

function list<T>(length: number, value: (i: number) => T) {
  return Array.from({ length }, (_, i) => value(i))
}

function small(random: Random) {
  const n = random(1, 10)
  const roots = random(1, 3)
  const above = list(n, (i) => (i < roots ? -1 : random(Math.max(0, i - [2, 4, 10][random(0, 2)]), i - 1)))
  return build(random, above, () => list(random(1, 8), () => [random(0, n - 1), random(1, Math.min(n, 4))]))
}

function large(random: Random) {
  const n = 200000
  return build(random, list(n, (i) => (i === 0 ? -1 : random(Math.max(0, i - 3000), i - 1))), () => list(n, () => [random(0, n - 1), random(1, 60)]))
}

function edges(random: Random) {
  const n = 200000
  const ask = (most: number) => () => list(n, () => [random(0, n - 1), random(1, most)])
  return [
    "1 1\n0\n1 1",
    "2 2\n0 1\n2 1\n2 2",
    "3 2\n0 1 1\n2 1\n3 2",
    "3 1\n2 3 0\n1 2",
    build(random, list(n, (i) => i - 1), ask(n)),
    build(random, list(n, (i) => i - 1), ask(n), false),
    build(random, list(n, () => -1), ask(2)),
    build(random, list(n, (i) => (i ? 0 : -1)), ask(2)),
    build(random, list(n, (i) => (i ? (i - 1) >> 1 : -1)), ask(17)),
    build(random, list(n, (i) => (i < 2 ? i - 1 : i - 2)), ask(n / 2)),
    build(random, list(n, (i) => (i < n / 2 ? i - 1 : n / 2 - 1)), ask(n / 2)),
    build(random, list(n, (i) => (i ? random(0, i - 1) : -1)), ask(15)),
    build(random, list(1000, (i) => (i < 5 ? -1 : random(Math.max(0, i - 40), i - 1))), () => list(1500, () => [random(0, 999), random(1, 30)])),
  ]
}
