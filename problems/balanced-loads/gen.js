function build(random, n, k, reach) {
  const tilts = Array.from({ length: n }, () => random(-reach, reach))
  return `${n} ${k}\n${tilts.join(" ")}`
}

function small(random) {
  return build(random, random(1, 7), random(1, 6), 12)
}

function large(random) {
  return build(random, 200000, 99991, 1000000000)
}
