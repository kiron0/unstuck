function build(random: Random, n: number, top: number) {
  return `${n}\n${Array.from({ length: n }, () => random(1, top)).join(" ")}`
}

function small(random: Random) {
  return build(random, random(1, 11), random(2, 12))
}

function large(random: Random) {
  return build(random, 200000, 1000000000)
}
