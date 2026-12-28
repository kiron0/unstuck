function build(random: Random, t: number, k: number, step: number, low: number, top: number) {
  const amounts = Array.from({ length: k }, (_, i) => i * step + random(1, step))
  const tins = Array.from({ length: t }, () => random(low, top))
  return `${t} ${k}\n${amounts.join(" ")}\n${tins.join(" ")}`
}

function small(random: Random) {
  return build(random, random(1, 3), random(1, 3), random(1, 2), 1, 7)
}

function large(random: Random) {
  return build(random, 50000, 20, 40, 1, 50000)
}
