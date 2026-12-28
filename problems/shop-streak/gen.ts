function build(random: Random, n: number, q: number, top: number) {
  const days = Array.from({ length: n }, () => random(-top, top))
  const changes = Array.from({ length: q }, () => `${random(1, n)} ${random(-top, top)}`)
  return `${n} ${q}\n${days.join(" ")}\n${changes.join("\n")}`
}

function small(random: Random) {
  return build(random, random(1, 9), random(1, 5), 9)
}

function large(random: Random) {
  return build(random, 50000, 50000, 1000000)
}
