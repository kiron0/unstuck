function shuffled(random: Random, n: number) {
  const order = Array.from({ length: n }, (_, i) => i + 1)
  for (let i = n - 1; i > 0; i--) {
    const j = random(0, i)
    ;[order[i], order[j]] = [order[j], order[i]]
  }
  return order
}

function build(random: Random, n: number, m: number, top: number, reach: number, loops: boolean) {
  const order = shuffled(random, n)
  const lines = [`${n} ${m}`, Array.from({ length: n }, () => random(1, top)).join(" ")]
  for (let i = 0; i < m; i++) {
    const a = random(0, n - 2)
    const b = Math.min(n - 1, a + random(1, reach))
    lines.push(loops && random(1, 8) === 1 ? `${order[b]} ${order[a]}` : `${order[a]} ${order[b]}`)
  }
  return lines.join("\n")
}

function small(random: Random) {
  return build(random, random(2, 7), random(1, 9), 9, 6, random(0, 2) === 0)
}

function large(random: Random) {
  return build(random, 200000, 200000, 1000000, 5, false)
}
