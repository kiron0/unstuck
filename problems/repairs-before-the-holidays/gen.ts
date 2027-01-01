function build(n: number, k: number, rules: number[][]) {
  return [[n, rules.length, k], ...rules].map((line) => line.join(" ")).join("\n")
}

function pairs(n: number) {
  return Array.from({ length: n * n }, (_, i) => [Math.floor(i / n) + 1, (i % n) + 1]).filter(([a, b]) => a < b)
}

function mix(random: Random, n: number, rules: number[][]) {
  const names = Array.from({ length: n }, (_, i) => i + 1)
  for (let i = n - 1; i > 0; i--) {
    const j = random(0, i)
    const name = names[i]
    names[i] = names[j]
    names[j] = name
  }
  return rules.map(([a, b]) => [names[a - 1], names[b - 1]])
}

function some(random: Random, n: number, chance: number) {
  return mix(random, n, pairs(n).filter(() => random(1, 100) <= chance))
}

function small(random: Random) {
  const n = random(1, 6)
  return build(n, random(1, 3), some(random, n, random(0, 60)))
}

function large(random: Random) {
  return build(15, random(2, 5), some(random, 15, random(3, 15)))
}

function edges(random: Random) {
  const all = pairs(15)
  return [
    "1 0 1",
    "1 0 15",
    build(15, 1, []),
    build(15, 3, []),
    build(15, 4, []),
    build(15, 7, []),
    build(15, 15, []),
    build(15, 2, all),
    build(15, 3, mix(random, 15, all.filter(([a, b]) => b === a * 2 || b === a * 2 + 1))),
    build(15, 3, mix(random, 15, all.filter(([a, b]) => b - a === 5))),
    build(15, 4, mix(random, 15, all.filter(([a, b]) => a <= 7 && b > 7))),
    build(15, 2, mix(random, 15, all.filter(([a, b]) => b - a === 1 && b <= 8))),
    build(6, 2, mix(random, 6, pairs(6).filter(([a, b]) => b === a + 2))),
  ]
}
