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
