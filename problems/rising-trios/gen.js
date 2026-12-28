function build(random, n, top) {
  return `${n}\n${Array.from({ length: n }, () => random(1, top)).join(" ")}`
}

function small(random) {
  return build(random, random(1, 9), random(1, 9))
}

function large(random) {
  return build(random, 200000, 1000000000)
}
