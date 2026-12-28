function build(random: Random, n: number, top: number) {
  return `${n}\n${Array.from({ length: n }, () => random(1, top)).join(" ")}`
}

function small(random: Random) {
  return build(random, random(1, 6), 12)
}

function large(random: Random) {
  return build(random, 200, 1000000)
}
