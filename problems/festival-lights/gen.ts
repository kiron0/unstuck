function build(random: Random, n: number, k: number) {
  return `${n} ${k}\n${Array.from({ length: n }, () => random(1, k)).join(" ")}`
}

function small(random: Random) {
  const n = random(1, 9)
  return build(random, n, random(1, Math.min(n, 4)))
}

function large(random: Random) {
  return build(random, 200000, 20000)
}
