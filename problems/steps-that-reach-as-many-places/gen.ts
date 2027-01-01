function build(questions: number[][]) {
  return [questions.length, ...questions.map((question) => question.join(" "))].join("\n")
}

function list(length: number, question: (i: number) => number[]) {
  return Array.from({ length }, (_, i) => question(i))
}

function any(random: Random, top: number) {
  const m = random(1, top)
  return [random(0, m - 1), m]
}

function small(random: Random) {
  return build(list(random(1, 4), () => any(random, 60)))
}

function large(random: Random) {
  return build(list(50, () => any(random, 10000000000)))
}

function edges(random: Random) {
  const top = 10000000000
  const prime = 9999999967
  return [
    build([[0, 1]]),
    build([[0, 12]]),
    build([[6, 12], [4, 12], [3, 12], [1, 12]]),
    build([[1, 2], [1, 4], [1, 8], [1, 16], [1, 32]]),
    build([[1, 27], [3, 27], [9, 27], [0, 27]]),
    build([[0, top], [1, top], [top / 2, top]]),
    build(list(50, () => [random(1, prime - 1), prime])),
    build([[1, 9999800001], [99999, 9999800001], [99991, 9998200081]]),
    build([[1, 8589934592], [1, 3486784401], [1, 9765625]]),
    build([[1, 6469693230], [30, 6469693230]]),
    build(list(50, (i) => [i * 3, 240])),
    build(list(50, () => {
      const g = random(1, 100000)
      const k = random(2, 100000)
      return [g * random(1, k - 1), g * k]
    })),
  ]
}
