function build(random: Random, n: number, q: number, reach: number) {
  const older = Array.from({ length: n - 1 }, (_, i) => random(Math.max(1, i + 2 - reach), i + 1))
  const questions = Array.from({ length: q }, () => `${random(1, n)} ${random(1, n)}`)
  return `${n} ${q}\n${older.join(" ")}\n${questions.join("\n")}`
}

function small(random: Random) {
  return build(random, random(2, 14), random(1, 6), random(1, 5))
}

function large(random: Random) {
  return build(random, 100000, 100000, 8)
}

function edges(random: Random) {
  const n = 100000
  const list = (older: (recipe: number) => number, question: (i: number) => string) =>
    `${n} ${n}\n${Array.from({ length: n - 1 }, (_, i) => older(i + 2)).join(" ")}\n${Array.from({ length: n }, (_, i) => question(i)).join("\n")}`
  return [
    "2 1\n1\n1 2",
    "2 1\n1\n2 2",
    "3 1\n1 1\n3 2",
    list((recipe) => recipe - 1, (i) => `${n} ${i + 1}`),
    list((recipe) => Math.max(1, recipe - 2), (i) => `${n - (i % 2)} ${n - 1 + (i % 2)}`),
    list(() => 1, (i) => `${i + 1} ${n - i}`),
    list((recipe) => recipe >> 1, () => `${random(1, n)} ${random(1, n)}`),
  ]
}
