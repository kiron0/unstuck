function build(row: number[], questions: number[]) {
  return `${row.length} ${questions.length}\n${row.sort((a, b) => a - b).join(" ")}\n${questions.join(" ")}`
}

function list(length: number, item: (i: number) => number) {
  return Array.from({ length }, (_, i) => item(i))
}

function small(random: Random) {
  const most = random(1, 9)
  return build(list(random(1, 10), () => random(1, most)), list(random(1, 8), () => random(1, most + 1)))
}

function large(random: Random) {
  return build(list(200000, () => random(1, 50000)), list(200000, () => random(1, 50001)))
}

function edges(random: Random) {
  const n = 200000
  const top = 1000000000
  const row = list(n, () => random(1, top))
  return [
    "1 1\n1\n1",
    "1 3\n5\n4 5 6",
    build(list(n, () => top), list(n, () => top)),
    build(list(n, () => 1), list(n, () => 1)),
    build(list(n, (i) => i + 1), list(n, (i) => i + 1)),
    build([...row], row.map((tree, i) => (i % 2 ? tree : random(1, top)))),
    build(list(n, (i) => (i < n / 2 ? 1 : top)), list(n, (i) => [1, 2, top - 1, top][i % 4])),
    build(list(3000, () => random(1, 40)), list(3000, () => random(1, 41))),
    build(list(3000, () => random(1, 5000)), list(3000, () => random(1, 5000))),
  ]
}
