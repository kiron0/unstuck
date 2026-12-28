function build(random, n, minutes) {
  const lines = [`${n} ${minutes}`]
  for (let i = 0; i < n; i++) {
    const a = random(1, minutes)
    const b = random(1, minutes)
    lines.push(`${Math.min(a, b)} ${Math.max(a, b)}`)
  }
  return lines.join("\n")
}

function small(random) {
  return build(random, random(1, 6), random(1, 8))
}

function large(random) {
  return build(random, 200000, 1000000)
}
