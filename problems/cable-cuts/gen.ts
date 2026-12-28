function build(random: Random, n: number, m: number, q: number) {
  const lines = [`${n} ${m} ${q}`]
  for (let i = 0; i < m; i++) {
    const a = random(1, n)
    const b = ((a + random(1, n - 1) - 1) % n) + 1
    lines.push(`${a} ${b}`)
  }
  const order = Array.from({ length: m }, (_, i) => i + 1)
  for (let i = m - 1; i > 0; i--) {
    const j = random(0, i)
    ;[order[i], order[j]] = [order[j], order[i]]
  }
  lines.push(order.slice(0, q).join(" "))
  return lines.join("\n")
}

function small(random: Random) {
  const m = random(1, 8)
  return build(random, random(2, 6), m, random(1, m))
}

function large(random: Random) {
  return build(random, 200000, 200000, 150000)
}

function edges(random: Random) {
  const n = 200000
  const list = Array.from({ length: n - 1 }, (_, i) => i + 1)
  const chain = `${n} ${n - 1} ${n - 1}\n${list.map((i) => `${i} ${i + 1}`).join("\n")}`
  const star = `${n} ${n - 1} ${n - 1}\n${list.map((i) => `${i + 1} 1`).join("\n")}`
  return [
    "2 1 1\n1 2\n1",
    "2 2 2\n1 2\n2 1\n2 1",
    `${chain}\n${list.join(" ")}`,
    `${chain}\n${[...list].reverse().join(" ")}`,
    `${star}\n${list.join(" ")}`,
    build(random, 2, n, n),
    build(random, 200000, 200000, 200000),
  ]
}
