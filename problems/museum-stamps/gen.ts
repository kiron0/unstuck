function build(random: Random, n: number, s: number, top: number) {
  return `${n} ${s}\n${Array.from({ length: n }, () => random(-top, Math.floor(top / 2))).join(" ")}`
}

function small(random: Random) {
  return build(random, random(1, 10), random(0, 12), random(2, 10))
}

function large(random: Random) {
  return build(random, 200000, 1000000000, 1000000000)
}
