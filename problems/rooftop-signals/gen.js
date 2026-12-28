function build(random, n, top) {
  return `${n}\n${Array.from({ length: n }, () => random(1, top)).join(" ")}`
}

function small(random) {
  return build(random, random(1, 8), random(1, 6))
}

function large(random) {
  return build(random, 200000, 1000)
}
