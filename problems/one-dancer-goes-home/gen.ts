function build(random: Random, n: number, k: number, sorted = false) {
  const line = Array.from({ length: n }, (_, i) => i + 1)
  for (let i = n - 1; i > 0 && !sorted; i--) {
    const j = random(0, i)
    const dancer = line[i]
    line[i] = line[j]
    line[j] = dancer
  }
  const next = Array.from({ length: n }, () => 0)
  line.forEach((dancer, i) => {
    next[dancer - 1] = line[i + 1] ?? 0
  })
  return `${n} ${line[0]} ${k}\n${next.join(" ")}`
}

function small(random: Random) {
  const n = random(2, 9)
  return build(random, n, random(1, n))
}

function large(random: Random) {
  return build(random, 200000, random(1, 200000))
}

function edges(random: Random) {
  return [
    "2 1 1\n2 0",
    "2 2 2\n0 1",
    build(random, 200000, 200000),
    build(random, 200000, 1),
    build(random, 200000, 199999, true),
    build(random, 1000, 1000),
    build(random, 1000, 1),
  ]
}
