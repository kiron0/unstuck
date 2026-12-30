function build(cards: number[], questions: number[][]) {
  return [`${cards.length} ${questions.length}`, cards.join(" "), ...questions.map((question) => question.join(" "))].join("\n")
}

function row(random: Random, n: number, most: number) {
  return Array.from({ length: n }, () => random(1, most))
}

function parts(random: Random, n: number, q: number) {
  return Array.from({ length: q }, () => {
    const one = random(1, n)
    const other = random(1, n)
    return [Math.min(one, other), Math.max(one, other)]
  })
}

function small(random: Random) {
  const n = random(1, 14)
  return build(row(random, n, random(1, 6)), parts(random, n, random(1, 10)))
}

function large(random: Random) {
  return build(row(random, 100000, 100000), parts(random, 100000, 100000))
}

function edges(random: Random) {
  const n = 100000
  return [
    build([5], [[1, 1]]),
    build(Array.from({ length: n }, () => 100000), [[1, n]]),
    build(Array.from({ length: n }, () => 7), parts(random, n, n)),
    build(row(random, n, 300), Array.from({ length: n }, (_, i) => (i % 2 ? [1, random(1, 9)] : [random(1, n), n]))),
    build(row(random, 1, 1), Array.from({ length: n }, () => [1, 1])),
    build(row(random, 1000, 20), parts(random, 1000, 1000)),
    build(row(random, 1000, 1000), parts(random, 1000, 900)),
  ]
}
