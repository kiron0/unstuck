function build(scores: number[]) {
  return `${scores.length}\n${scores.join(" ")}`
}

function list(length: number, score: (i: number) => number) {
  return build(Array.from({ length }, (_, i) => score(i)))
}

function small(random: Random) {
  const most = [3, 10, 1000][random(0, 2)]
  return list(random(2, 12), () => random(1, most))
}

function large(random: Random) {
  return list(100000, () => random(1, 1000000))
}

function edges(random: Random) {
  const n = 100000
  const most = 1000000
  return [
    "2\n1 1",
    "2\n1 1000000",
    "2\n1000000 1",
    "3\n1 1000000 1",
    "3\n1000000 1 1",
    list(n, () => 1),
    list(n, () => most),
    list(n, (i) => (i % 2 ? most : 1)),
    list(n, (i) => (i % 3 ? 1 : most)),
    list(n, (i) => i + 1),
    list(n - 1, (i) => n - i),
    list(n, () => (random(1, 50) === 1 ? most : random(1, 100))),
    list(1400, () => random(1, most)),
  ]
}
