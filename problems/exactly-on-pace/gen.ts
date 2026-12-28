function build(random: Random, n: number, k: number, top: number) {
  return `${n} ${k}\n${Array.from({ length: n }, () => random(0, top)).join(" ")}`
}

function small(random: Random) {
  return build(random, random(1, 9), random(0, 5), random(1, 8))
}

function large(random: Random) {
  return build(random, 200000, 50, 100)
}
