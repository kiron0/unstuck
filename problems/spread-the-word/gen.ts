function build(random: Random, n: number, m: number, top: number, reach: number) {
  const costs = Array.from({ length: n }, () => random(1, top))
  const arrows = Array.from({ length: m }, () => {
    const a = random(1, n)
    const b = ((a - 1 + random(1, reach)) % n) + 1
    return random(0, 2) ? `${a} ${b}` : `${b} ${a}`
  })
  return `${n} ${m}\n${costs.join(" ")}\n${arrows.join("\n")}`
}

function small(random: Random) {
  const n = random(2, 8)
  return build(random, n, random(1, 10), 20, random(1, n - 1))
}

function large(random: Random) {
  return build(random, 100000, 200000, 1000000000, 3)
}
