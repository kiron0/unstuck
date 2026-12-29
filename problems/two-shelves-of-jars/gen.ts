function list<Item>(length: number, item: (i: number) => Item) {
  return Array.from({ length }, (_, i) => item(i))
}

function part(random: Random, n: number) {
  const [one, other] = [random(1, n), random(1, n)]
  return [Math.min(one, other), Math.max(one, other)]
}

function question(random: Random, n: number, m: number) {
  const [a, b] = part(random, n)
  const [c, d] = part(random, m)
  return [a, b, c, d, random(1, b - a + d - c + 2)]
}

function build(one: number[], two: number[], questions: number[][]) {
  const sorted = [one, two].map((shelf) => shelf.sort((x, y) => x - y).join(" "))
  const lines = questions.map((line) => line.join(" "))
  return [`${one.length} ${two.length} ${questions.length}`, ...sorted, ...lines].join("\n")
}

function small(random: Random) {
  const [n, m] = [random(1, 8), random(1, 8)]
  const most = [3, 20, 1000000000][random(0, 2)]
  const weight = () => random(1, most)
  return build(list(n, weight), list(m, weight), list(random(1, 9), () => question(random, n, m)))
}

function large(random: Random) {
  const n = 100000
  const weight = () => random(1, 1000000000)
  return build(list(n, weight), list(n, weight), list(n, () => question(random, n, n)))
}

function edges(random: Random) {
  const n = 100000
  const weight = () => random(1, 1000000000)
  const many = list(n, () => question(random, n, n))
  return [
    "1 1 2\n1000000000\n1\n1 1 1 1 1\n1 1 1 1 2",
    "2 1 3\n5 5\n5\n1 2 1 1 1\n1 2 1 1 2\n1 2 1 1 3",
    "1 4 2\n9\n1 2 3 4\n1 1 1 4 5\n1 1 2 3 3",
    build(list(n, (i) => i + 1), list(n, (i) => n + i + 1), many),
    build(list(n, (i) => n + i + 1), list(n, (i) => i + 1), many),
    build(list(n, () => 7), list(n, () => 7), many),
    build(list(n, (i) => 2 * i + 1), list(n, (i) => 2 * i + 2), list(n, (i) => [1, n, 1, n, 2 * i + 1])),
    build(list(n, weight), [500000000], list(n, () => question(random, n, 1))),
    build([500000000], list(n, weight), list(n, () => question(random, 1, n))),
    build(list(500, () => random(1, 300)), list(400, () => random(1, 300)), list(900, () => question(random, 500, 400))),
    build(list(500, weight), list(400, weight), list(900, () => question(random, 500, 400))),
  ]
}
