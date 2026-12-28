function small(random: Random) {
  const n = random(2, 6)
  const m = random(1, 9)
  const lines = [`${n} ${m}`]
  for (let i = 0; i < m; i++) {
    const a = random(1, n)
    lines.push(`${a} ${((a + random(1, n - 1) - 1) % n) + 1} ${random(1, 20)}`)
  }
  return lines.join("\n")
}

function large(random: Random) {
  const n = 50000
  const lines = [`${n} 100000`]
  for (let town = 2; town <= n; town++) lines.push(`${random(Math.max(1, town - 20), town - 1)} ${town} ${random(1, 10000)}`)
  while (lines.length <= 100000) {
    const a = random(1, n - 100)
    lines.push(`${a} ${a + random(1, 100)} ${random(1, 10000)}`)
  }
  return lines.join("\n")
}

function edges(random: Random) {
  const n = 50000
  const chain = Array.from({ length: n - 1 }, (_, i) => `${i + 1} ${i + 2} 10000`)
  const back = Array.from({ length: n - 1 }, (_, i) => `${i + 2} ${i + 1} ${random(1, 10000)}`)
  const star = Array.from({ length: n - 1 }, (_, i) => `1 ${i + 2} ${n - i > 10000 ? 10000 : n - i}`)
  const row = Array.from({ length: n - 2 }, (_, i) => `${i + 2} ${i + 3} 1`)
  return [
    "2 1\n1 2 10000",
    "2 2\n1 2 5\n2 1 3",
    "3 1\n1 2 5",
    `${n} ${n - 1}\n${chain.join("\n")}`,
    `${n} ${2 * n - 2}\n${chain.join("\n")}\n${back.join("\n")}`,
    `${n} ${2 * n - 3}\n${star.join("\n")}\n${row.join("\n")}`,
    `${n} ${n - 2}\n${chain.slice(0, -1).join("\n")}`,
  ]
}
