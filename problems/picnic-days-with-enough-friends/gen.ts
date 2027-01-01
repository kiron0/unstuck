function build(k: number, friends: number[][], questions: number[][]) {
  return [`${friends.length} ${k} ${questions.length}`, ...[...friends, ...questions].map((stretch) => stretch.join(" "))].join("\n")
}

function list(length: number, stretch: (i: number) => number[]) {
  return Array.from({ length }, (_, i) => stretch(i))
}

function any(random: Random, last: number) {
  return [random(1, last), random(1, last)].sort((a, b) => a - b)
}

function small(random: Random) {
  const n = random(1, 7)
  const last = [4, 10, 30][random(0, 2)]
  return build(random(1, Math.min(n, 4)), list(n, () => any(random, last)), list(random(1, 6), () => any(random, last)))
}

function large(random: Random) {
  const n = 200000
  return build(random(90000, 99000), list(n, () => any(random, n)), list(n, () => any(random, n)))
}

function edges(random: Random) {
  const n = 200000
  return [
    "1 1 1\n1 1\n1 1",
    "1 1 2\n200000 200000\n1 200000\n200000 200000",
    "1 1 1\n2 3\n1 5",
    "2 2 3\n1 3\n3 5\n1 5\n3 3\n1 2",
    build(n, list(n, () => [1, n]), list(n, () => [1, n])),
    build(n, list(n, (i) => (i ? [1, n] : [5, 7])), list(n, (i) => [i + 1, i + 1])),
    build(1, list(n, (i) => [i + 1, i + 1]), list(n, () => any(random, n))),
    build(2, list(n, (i) => [i + 1, Math.min(n, i + 2)]), list(n, () => any(random, n))),
    build(1, list(n / 2, (i) => [2 * i + 1, 2 * i + 1]), list(n, () => any(random, n))),
    build(3, list(n, () => any(random, 50)), list(n, () => any(random, 60))),
    build(5, list(300, () => any(random, 200)), list(150, () => any(random, 220))),
  ]
}
