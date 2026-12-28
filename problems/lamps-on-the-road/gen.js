function build(random, n, k, end) {
  return `${n} ${k}\n${Array.from({ length: n }, () => random(0, end)).join(" ")}`
}

function small(random) {
  const n = random(1, 7)
  return build(random, n, random(1, n), random(1, 25))
}

function large(random) {
  return build(random, 200000, 5000, 1000000000)
}
