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
