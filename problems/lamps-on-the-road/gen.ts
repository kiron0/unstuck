function build(random: Random, n: number, k: number, end: number) {
  return `${n} ${k}\n${Array.from({ length: n }, () => random(0, end)).join(" ")}`
}

function small(random: Random) {
  const n = random(1, 7)
  return build(random, n, random(1, n), random(1, 25))
}

function large(random: Random) {
  return build(random, 200000, 5000, 1000000000)
}
