function build(n: number, rules: number[][]) {
  return [[n, rules.length], ...rules].map((line) => line.join(" ")).join("\n")
}

function list(length: number, rule: (i: number) => number[]) {
  return Array.from({ length }, (_, i) => rule(i))
}

function mixed(random: Random, n: number) {
  const names = Array.from({ length: n }, (_, i) => i + 1)
  for (let i = n - 1; i > 0; i--) {
    const j = random(0, i)
    const name = names[i]
    names[i] = names[j]
    names[j] = name
  }
  return names
}

function rules(random: Random, n: number, count: number, reach: number) {
  const names = mixed(random, n)
  return list(n > 1 ? count : 0, () => {
    const a = random(0, n - 2)
    const b = random(a + 1, Math.min(n - 1, a + reach))
    return [names[a], names[b]]
  })
}

function small(random: Random) {
  const n = random(1, 7)
  return build(n, rules(random, n, random(0, n), n))
}

function large(random: Random) {
  const n = 100000
  return build(n, rules(random, n, 200000, n))
}

function edges(random: Random) {
  const n = 100000
  return [
    "1 0",
    "7 0",
    build(2, [[2, 1]]),
    build(2, [[2, 1], [2, 1]]),
    build(5, [[5, 1], [4, 2]]),
    build(6, [[6, 1], [6, 2], [6, 3]]),
    `${n} 0`,
    build(n, list(n - 1, (i) => [i + 2, i + 1])),
    build(n, list(n - 1, (i) => [i + 1, i + 2])),
    build(n, list(n - 1, (i) => [n, i + 1])),
    build(n, list(n - 1, (i) => [i + 2, 1])),
    build(n, list(n / 2, (i) => [i + 1 + n / 2, i + 1])),
    build(n, rules(random, n, 200000, 3)),
    build(n, rules(random, n, 30000, n)),
  ]
}
