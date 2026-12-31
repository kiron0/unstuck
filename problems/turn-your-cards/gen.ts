function list<Item>(length: number, item: (i: number) => Item) {
  return Array.from({ length }, (_, i) => item(i))
}

function build(cards: string[], steps: number[][]) {
  steps[steps.length - 1][0] = 2
  return [`${cards.length} ${steps.length}`, cards.join(""), ...steps.map((step) => step.join(" "))].join("\n")
}

function row(random: Random, n: number, whites: number) {
  return list(n, () => (random(1, whites) === 1 ? "W" : "R"))
}

function mixed(random: Random, n: number, q: number) {
  return list(q, () => [random(1, 2), ...[random(1, n), random(1, n)].sort((a, b) => a - b)])
}

function small(random: Random) {
  const n = random(1, 14)
  return build(row(random, n, random(1, 5)), mixed(random, n, random(1, 10)))
}

function large(random: Random) {
  return build(row(random, 100000, 3), mixed(random, 100000, 100000))
}

function edges(random: Random) {
  const n = 100000
  const red = list(n, () => "R")
  return [
    "1 1\nR\n2 1 1",
    "1 3\nW\n2 1 1\n1 1 1\n2 1 1",
    build(red, list(n, (i) => [2, 2 + (i % 7), n - 1 - (i % 11)])),
    build(red, list(n, (i) => [i % 2 ? 2 : 1, 2, n - 1])),
    build(list(n, (i) => (i % 2 ? "R" : "W")), mixed(random, n, n)),
    build(list(n, () => "W"), list(n, (i) => (i % 2 ? [2, 1, n] : [1, i + 1, i + 1]))),
    build(red, list(n, (i) => (i % 2 ? [2, 1, n] : [1, 1, i + 1]))),
    build(row(random, n, 1000), list(n, (i) => { const from = random(1, n - 3000); return [i % 5 ? 2 : 1, from, from + random(0, 3000)] })),
    build(row(random, 2000, 30), mixed(random, 2000, 2000)),
    build(row(random, 2000, 200), list(2000, (i) => { const from = random(1, 1900); return [i % 4 ? 2 : 1, from, random(from, 2000)] })),
  ]
}
