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

function edges(random: Random) {
  const n = 200000
  const times = Array(n).fill(1000000).join(" ")
  const rules = (rule: (i: number) => string, m = n - 1) => `${n} ${m}\n${times}\n${Array.from({ length: m }, (_, i) => rule(i + 1)).join("\n")}`
  return [
    "2 1\n1 1\n2 1",
    "2 2\n3 4\n1 2\n1 2",
    rules((i) => `${i} ${i + 1}`),
    rules((i) => `${i + 1} ${i}`),
    rules((i) => `${i} ${(i % n) + 1}`, n),
    rules((i) => `1 ${i + 1}`),
    rules((i) => `${i} ${n}`),
    build(random, 1000, 200000, 1000000, 1000, false),
  ]
}
