function build(random: Random, n: number, k: number, c: number, low: number, top: number) {
  return `${n} ${k} ${c}\n${Array.from({ length: n }, () => random(low, top)).join(" ")}`
}

function small(random: Random) {
  const n = random(1, 6)
  const k = random(1, Math.min(n, 4))
  return build(random, n, k, random(Math.ceil(n / k), n), 1, random(2, 12))
}

function large(random: Random) {
  return build(random, 13, 4, 4, 100000, 1000000)
}
