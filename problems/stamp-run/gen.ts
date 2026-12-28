function build(random: Random, n: number, top: number) {
  return `${n}\n${Array.from({ length: n }, () => random(1, top)).join(" ")}`
}

function small(random: Random) {
  return build(random, random(1, 14), random(3, 25))
}

function large(random: Random) {
  return build(random, 200000, 250000)
}
