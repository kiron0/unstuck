function build(random: Random, n: number, k: number, reach: number) {
  const tilts = Array.from({ length: n }, () => random(-reach, reach))
  return `${n} ${k}\n${tilts.join(" ")}`
}

function small(random: Random) {
  return build(random, random(1, 7), random(1, 6), 12)
}

function large(random: Random) {
  return build(random, 200000, 99991, 1000000000)
}
