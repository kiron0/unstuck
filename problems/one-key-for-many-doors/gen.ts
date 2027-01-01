function build(doors: number[], questions: number[][]) {
  return [`${doors.length} ${questions.length}`, doors.join(" "), ...questions.map((question) => question.join(" "))].join("\n")
}

function list<T>(length: number, value: (i: number) => T) {
  return Array.from({ length }, (_, i) => value(i))
}

function stretch(random: Random, n: number) {
  const a = random(1, n)
  return [a, random(a, n)]
}

function small(random: Random) {
  const n = random(1, 9)
  const most = [1, 7, 1000000000][random(0, 2)]
  return build(list(n, () => random(0, most)), list(random(1, 6), () => stretch(random, n)))
}

function large(random: Random) {
  const n = 200000
  return build(list(n, () => random(0, 1000000000)), list(n, () => stretch(random, n)))
}

function edges(random: Random) {
  const n = 200000
  const top = 1000000000
  return [
    "1 1\n0\n1 1",
    "1 1\n1000000000\n1 1",
    "2 3\n5 5\n1 2\n1 1\n2 2",
    build(list(n, () => 0), list(n, () => [1, n])),
    build(list(n, () => top), list(n, () => [1, n])),
    build(list(n, (i) => top - i), list(n, (i) => [i + 1, i + 1])),
    build(list(n, () => random(0, top)), list(n, (i) => [i + 1, n])),
    build(list(n, () => random(0, 1)), list(n, () => stretch(random, n))),
    build([7], list(n, () => [1, 1])),
    build(list(2000, () => random(0, top)), list(2000, () => stretch(random, 2000))),
  ]
}
