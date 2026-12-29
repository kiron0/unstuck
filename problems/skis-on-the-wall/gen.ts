function list<Item>(length: number, item: (i: number) => Item) {
  return Array.from({ length }, (_, i) => item(i))
}

function question(random: Random, n: number) {
  const [one, other] = [random(1, n), random(1, n)]
  const [l, r] = [Math.min(one, other), Math.max(one, other)]
  return [l, r, random(1, r - l + 1)]
}

function build(skis: number[], questions: number[][]) {
  return `${skis.length} ${questions.length}\n${skis.join(" ")}\n${questions.map((line) => line.join(" ")).join("\n")}`
}

function small(random: Random) {
  const n = random(1, 9)
  const most = [3, 12, 1000000000][random(0, 2)]
  return build(list(n, () => random(1, most)), list(random(1, 9), () => question(random, n)))
}

function large(random: Random) {
  return build(list(100000, () => random(1, 1000000000)), list(100000, () => question(random, 100000)))
}

function edges(random: Random) {
  const n = 100000
  const many = list(n, () => question(random, n))
  return [
    "1 1\n7\n1 1 1",
    "2 3\n5 5\n1 2 1\n1 2 2\n2 2 1",
    "3 2\n1000000000 1 500\n2 3 2\n1 3 3",
    build(list(n, (i) => i + 1), many),
    build(list(n, (i) => n - i), many),
    build(list(n, () => 1000000000), many),
    build(list(n, (i) => (i % 2) + 1), many),
    build(list(n, () => random(1, 1000000000)), list(n, (i) => [i + 1, i + 1, 1])),
    build(list(n, () => random(1, 300)), list(n, (i) => [1, n, i + 1])),
    build(list(600, () => random(1, 100)), list(800, () => question(random, 600))),
    build(list(600, () => random(1, 1000000000)), list(800, () => question(random, 600))),
  ]
}
