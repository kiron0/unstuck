function build(random, n, top) {
  const lines = [n]
  for (let i = 0; i < n; i++) lines.push(`${random(1, top)} ${random(1, top)}`)
  return lines.join("\n")
}

function small(random) {
  return build(random, random(1, 6), 12)
}

function large(random) {
  return build(random, 200000, 100)
}
