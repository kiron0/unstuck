function build(temperatures: number[], questions: number[][]) {
  return [`${temperatures.length} ${questions.length}`, temperatures.join(" "), ...questions.map((question) => question.join(" "))].join("\n")
}

function ask(random: Random, n: number, q: number, most = n) {
  return Array.from({ length: q }, () => {
    const first = random(1, n)
    return [first, Math.min(n, first + random(0, most - 1))]
  })
}

function small(random: Random) {
  const n = random(1, 20)
  const most = random(0, 12)
  return build(Array.from({ length: n }, () => random(-most, most)), ask(random, n, random(1, 12)))
}

function large(random: Random) {
  return build(Array.from({ length: 200000 }, () => random(-1000000, 1000000)), ask(random, 200000, 200000))
}

function edges(random: Random) {
  const full = 200000
  const all = Array.from({ length: 33 }, (_, i) => Array.from({ length: 33 - i }, (_, j) => [i + 1, i + j + 1])).flat()
  return [
    build([0], [[1, 1]]),
    build([-1000000, 1000000], [[1, 2], [2, 2], [1, 1]]),
    build(Array.from({ length: 33 }, () => random(-3, 3)), all),
    build(Array.from({ length: 33 }, (_, i) => -i), all),
    build(Array.from({ length: full }, (_, i) => -i), Array.from({ length: full }, () => [1, full])),
    build(Array.from({ length: full }, () => 5), ask(random, full, full)),
    build(Array.from({ length: full }, (_, i) => i), ask(random, full, full, 3)),
    build(Array.from({ length: 131072 }, () => random(-1, 1)), [[1, 131072], [2, 131072], [1, 131071], [65537, 131072]]),
  ]
}
