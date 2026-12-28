function build(random: Random, n: number, low: number, top: number) {
  return `${n}\n${Array.from({ length: n }, () => random(low, top)).join(" ")}`
}

function small(random: Random) {
  return build(random, random(1, 10), 1, random(2, 12))
}

function large(random: Random) {
  return build(random, 100000, 90000, 100000)
}
