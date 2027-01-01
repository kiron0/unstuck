function build(colours: number[], events: number[][]) {
  const all = events.some(([kind]) => kind === 2) ? events : [...events.slice(1), [2, 1, colours.length]]
  return [`${colours.length} ${all.length}`, colours.join(" "), ...all.map((event) => event.join(" "))].join("\n")
}

function list<T>(length: number, value: (i: number) => T) {
  return Array.from({ length }, (_, i) => value(i))
}

function walk(random: Random, n: number) {
  const a = random(1, n)
  return [2, a, random(a, n)]
}

function small(random: Random) {
  const n = random(1, 9)
  const most = [2, 4, 30][random(0, 2)]
  return build(list(n, () => random(1, most)), list(random(1, 12), () => (random(0, 1) ? walk(random, n) : [1, random(1, n), random(1, most)])))
}

function large(random: Random) {
  const n = 200000
  return build(list(n, () => random(1, 30)), list(n, () => (random(0, 1) ? walk(random, n) : [1, random(1, n), random(1, 30)])))
}

function edges(random: Random) {
  const n = 200000
  return [
    "1 1\n30\n2 1 1",
    "1 3\n1\n1 1 30\n2 1 1\n1 1 1",
    "2 3\n1 2\n2 1 2\n1 2 1\n2 1 2",
    build(list(n, () => 1), list(n, () => [2, 1, n])),
    build(list(n, () => 1), list(n, (i) => (i % 2 ? [2, 1, n] : [1, random(1, n), random(1, 30)]))),
    build(list(n, (i) => (i % 30) + 1), list(n, () => walk(random, n))),
    build(list(n, (i) => Math.floor((i * 30) / n) + 1), list(n, () => walk(random, n))),
    build(list(n - 1, () => random(1, 30)), list(n, (i) => [2, (i % (n - 1)) + 1, (i % (n - 1)) + 1])),
    build(list(n, () => random(1, 30)), list(n, (i) => (i < n - 1 ? [1, i + 1, 7] : [2, 1, n]))),
    build(list(n, () => 5), list(n, (i) => (i % 3 === 0 ? [1, n / 2, random(1, 30)] : [2, n / 2 - random(0, 9), n / 2 + random(0, 9)]))),
    build([1], list(n, (i) => (i % 2 ? [2, 1, 1] : [1, 1, random(1, 30)]))),
    build(list(1500, () => random(1, 12)), list(3000, () => (random(0, 1) ? walk(random, 1500) : [1, random(1, 1500), random(1, 30)]))),
  ]
}
