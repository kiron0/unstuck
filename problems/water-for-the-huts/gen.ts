function list<Item>(length: number, item: (i: number) => Item) {
  return Array.from({ length }, (_, i) => item(i))
}

function mix<Item>(random: Random, items: Item[]) {
  for (let i = items.length - 1; i > 0; i--) {
    const j = random(0, i)
    const item = items[i]
    items[i] = items[j]
    items[j] = item
  }
  return items
}

function build(random: Random, n: number, k: number, pipes: number[][]) {
  const names = mix(random, list(n, (i) => i + 1))
  const huts = mix(random, list(n, (i) => i)).slice(0, k)
  return named(n, huts.map((hut) => names[hut]), pipes.map(([a, b, cost]) => [names[a], names[b], cost]))
}

function named(n: number, huts: number[], pipes: number[][]) {
  return [`${n} ${pipes.length} ${huts.length}`, huts.join(" "), ...pipes.map((pipe) => pipe.join(" "))].join("\n")
}

function network(random: Random, n: number, extra: number, reach: number, most: number) {
  const pipes = list(n - 1, (i) => [i + 1, random(Math.max(0, i + 1 - reach), i), random(1, most)])
  for (let i = 0; i < extra; i++) {
    const a = random(1, n - 1)
    pipes.push([a, random(Math.max(0, a - reach), a - 1), random(1, most)])
  }
  return pipes
}

function grid(random: Random, rows: number, columns: number, most: number) {
  const pipes: number[][] = []
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < columns; c++) {
      if (c + 1 < columns) pipes.push([r * columns + c, r * columns + c + 1, random(1, most)])
      if (r + 1 < rows) pipes.push([r * columns + c, (r + 1) * columns + c, random(1, most)])
    }
  }
  return pipes
}

function small(random: Random) {
  const n = random(2, 9)
  return build(random, n, random(2, Math.min(n, 5)), network(random, n, random(0, 9), n, [3, 20][random(0, 1)]))
}

function large(random: Random) {
  return build(random, 3000, 9, network(random, 3000, 7001, 200, 1000000))
}

function edges(random: Random) {
  const top = 1000000
  const n = 3000
  return [
    "2 1 2\n2 1\n1 2 1000000",
    "2 3 2\n1 2\n1 2 7\n2 1 4\n1 2 9",
    named(n, [1, n, 2, n - 1, 1500, 700, 2200, 3, 1000], list(n - 1, (i) => [i + 1, i + 2, top])),
    named(n, list(9, (i) => 2 + 300 * i), list(n - 1, (i) => [1, i + 2, top - i])),
    build(random, n, 9, grid(random, 50, 60, top)),
    build(random, n, 9, grid(random, 50, 60, 1)),
    build(random, n, 9, network(random, n, 7001, n, 5)),
    build(random, 150, 9, network(random, 150, 9851, 150, top)),
    build(random, 12, 6, network(random, 12, 30, 12, 50)),
    build(random, 9, 9, network(random, 9, 20, 9, 100)),
  ]
}
