function build(random: Random, n: number, top: number) {
  return `${n}\n${Array.from({ length: n }, () => random(0, top)).join(" ")}`
}

function small(random: Random) {
  return build(random, random(1, 9), random(1, 7))
}

function large(random: Random) {
  return build(random, 200000, 1000000000)
}
