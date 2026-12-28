function build(random: Random, n: number, k: number, x: number, top: number) {
  return `${n} ${k} ${x}\n${Array.from({ length: n }, () => random(1, top)).join(" ")}`
}

function small(random: Random) {
  const n = random(1, 10)
  const k = random(1, n)
  const top = random(1, 8)
  return build(random, n, k, random(k, Math.max(k, Math.floor((k * (top + 2)) / 2))), top)
}

function large(random: Random) {
  return build(random, 36, 18, 90000, 10000)
}
