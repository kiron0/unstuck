function build(random: Random, n: number, extra: number, reach: number) {
  const roads = Array.from({ length: n - 1 }, (_, i) => `${random(Math.max(1, i + 2 - reach), i + 1)} ${i + 2}`)
  for (let i = 0; i < extra; i++) {
    const a = random(1, n - 1)
    roads.push(`${random(a + 1, Math.min(n, a + reach))} ${a}`)
  }
  return `${n} ${roads.length}\n${roads.join("\n")}`
}

function small(random: Random) {
  return build(random, random(2, 9), random(0, 5), random(1, 5))
}

function large(random: Random) {
  return build(random, 100000, 60000, 3)
}

function edges() {
  const n = 100000
  const list = (roads: string[]) => `${n} ${roads.length}\n${roads.join("\n")}`
  const numbers = Array.from({ length: n - 1 }, (_, i) => i + 1)
  return [
    "2 1\n2 1",
    "2 2\n1 2\n2 1",
    "3 3\n1 2\n2 1\n2 3",
    list(numbers.map((i) => `${i} ${i + 1}`)),
    list([...numbers.map((i) => `${i} ${i + 1}`), `${n} 1`]),
    list(numbers.map((i) => `${i + 1} 1`)),
    list(numbers.flatMap((i) => [`${i} ${i + 1}`, `${i + 1} ${i}`])),
    list([...numbers.map((i) => `${i} ${i + 1}`), "1 50000", `50001 ${n}`]),
  ]
}
