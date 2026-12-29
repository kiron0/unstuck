function build(first: number[], second: number[], questions: number[][]) {
  return `${first.length} ${questions.length}\n${first.join(" ")}\n${second.join(" ")}\n${questions.map((pair) => pair.join(" ")).join("\n")}`
}

function list<Item>(length: number, item: (i: number) => Item) {
  return Array.from({ length }, (_, i) => item(i))
}

function small(random: Random) {
  const n = random(1, 8)
  const kinds = random(1, 5)
  const far = random(0, 1) * 999999990
  const spice = () => far + random(1, kinds)
  return build(list(n, spice), list(n, spice), list(random(1, 12), () => [random(1, n), random(1, n)]))
}

function large(random: Random) {
  const n = 200000
  const first = list(n, () => random(1, 1000000000))
  const second = list(n, (i) => first[i % 2 ? i - 1 : Math.min(n - 1, i + 1)])
  return build(first, second, list(n, () => {
    const x = random(1, n)
    return [x, x]
  }))
}

function edges(random: Random) {
  const n = 200000
  const all = list(n, (i) => [i + 1, i + 1])
  return [
    "1 1\n7\n7\n1 1",
    "1 1\n7\n8\n1 1",
    "2 2\n1 4\n2 3\n2 2\n1 1",
    "3 3\n5 5 5\n5 5 5\n1 3\n3 1\n2 2",
    "4 2\n1 1 2 2\n3 3 1 2\n2 2\n4 4",
    build(list(n, () => 9), list(n, () => 9), list(n, () => [random(1, n), random(1, n)])),
    build(list(n, (i) => i + 1), list(n, (i) => n - i), all),
    build(list(n, (i) => 1000000000 - i), list(n, (i) => 1000000000 - (i ^ 1)), all),
    build(list(n, () => random(1, 12)), list(n, () => random(1, 12)), list(n, () => [random(1, 40), random(1, 40)])),
    build(list(60, () => random(1, 6)), list(60, () => random(1, 6)), list(2000, () => [random(1, 30), random(1, 30)])),
    build(list(100, (i) => i + 1), list(100, (i) => (i ^ 1) + 1), list(2000, () => list(2, () => random(1, 100)))),
  ]
}
