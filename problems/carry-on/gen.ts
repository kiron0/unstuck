function build(random: Random, n: number, limit: number, heavy: number, joyful: number) {
  return `${n} ${limit}\n${Array.from({ length: n }, () => `${random(1, heavy)} ${random(1, joyful)}`).join("\n")}`
}

function small(random: Random) {
  return build(random, random(1, 7), random(1, 40), 20, 9)
}

function large(random: Random) {
  return build(random, 100, 1000000000, 50000000, 500)
}
