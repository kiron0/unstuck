function build(random, n, top) {
  return `${n}\n${Array.from({ length: n }, () => random(0, top)).join(" ")}`
}

function small(random) {
  return build(random, random(1, 9), 12)
}

function large(random) {
  return build(random, 200000, 10000)
}
