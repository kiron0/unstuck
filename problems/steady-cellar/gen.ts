function build(random: Random, n: number, d: number, top: number) {
  return `${n} ${d}\n${Array.from({ length: n }, () => random(0, top)).join(" ")}`
}

function small(random: Random) {
  return build(random, random(1, 12), random(0, 5), random(1, 10))
}

function large(random: Random) {
  return build(random, 200000, 999990000, 1000000000)
}
