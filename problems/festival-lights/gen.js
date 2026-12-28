function build(random, n, k) {
  return `${n} ${k}\n${Array.from({ length: n }, () => random(1, k)).join(" ")}`
}

function small(random) {
  const n = random(1, 9)
  return build(random, n, random(1, Math.min(n, 4)))
}

function large(random) {
  return build(random, 200000, 20000)
}
