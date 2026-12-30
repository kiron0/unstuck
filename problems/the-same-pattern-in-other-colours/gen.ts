function build(first: number[], second: number[]) {
  return [first.length, first.join(" "), second.join(" ")].join("\n")
}

function scarves(random: Random, n: number, kinds: number, step: number, mistakes: number) {
  const names = Array.from({ length: kinds }, (_, i) => (i + 1) * step)
  for (let i = kinds - 1; i > 0; i--) {
    const j = random(0, i)
    const name = names[i]
    names[i] = names[j]
    names[j] = name
  }
  const first = Array.from({ length: n }, () => random(1, kinds))
  const second = first.map((colour) => names[colour - 1])
  for (let i = 0; i < mistakes; i++) second[random(Math.floor(n / 2), n - 1)] = names[random(0, kinds - 1)]
  return build(first, second)
}

function small(random: Random) {
  return scarves(random, random(1, 9), random(1, 5), 1, random(0, 2))
}

function large(random: Random) {
  return scarves(random, 200000, 50000, 20000, 0)
}

function edges(random: Random) {
  const n = 200000
  const rows = Array.from({ length: n }, (_, i) => i + 1)
  return [
    build([1000000000], [1]),
    build(rows, [...rows].reverse()),
    build(rows, [...rows.slice(0, -1), 1]),
    build([...rows.slice(0, -1), 1], rows),
    build(rows.map(() => 3), rows.map(() => 3)),
    build(rows.map((i) => (i % 2) + 1), rows.map((i) => 2 - (i % 2))),
    scarves(random, n, 100000, 10000, 1),
    scarves(random, 3000, 40, 7, 1),
  ]
}
