function build(random: Random, n: number, w: number, top: number) {
  return `${n} ${w}\n${Array.from({ length: n }, () => random(1, top)).join(" ")}`
}

function small(random: Random) {
  return build(random, random(2, 10), random(1, 30), random(1, 25))
}

function large(random: Random) {
  return build(random, 200000, 1000000000, 1000000000)
}
