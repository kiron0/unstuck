function build(random: Random, n: number, top: number) {
  const lines = [String(n)]
  for (let i = 0; i < n; i++) lines.push(`${random(1, top)} ${random(1, top)}`)
  return lines.join("\n")
}

function small(random: Random) {
  return build(random, random(1, 6), 12)
}

function large(random: Random) {
  return build(random, 200000, 100)
}
