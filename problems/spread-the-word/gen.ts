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

function edges(random: Random) {
  const n = 100000
  const costs = Array(n).fill(1000000000).join(" ")
  const arrows = (list: string[]) => `${n} ${list.length}\n${costs}\n${list.join("\n")}`
  const numbers = Array.from({ length: n }, (_, i) => i + 1)
  return [
    "2 1\n5 3\n2 1",
    "2 2\n5 3\n1 2\n2 1",
    "2 2\n5 3\n1 2\n1 2",
    arrows(["1 2"]),
    arrows(numbers.map((i) => `${i} ${(i % n) + 1}`)),
    arrows(numbers.slice(1).map((i) => `${i} ${i - 1}`)),
    arrows(numbers.slice(1).map((i) => `${i - 1} ${i}`)),
    arrows(numbers.slice(1).flatMap((i) => [`${i - 1} ${i}`, `${i} ${i - 1}`])),
    arrows(numbers.slice(1).map((i) => `${i} 1`)),
    build(random, 100000, 200000, 1000000000, 99999),
  ]
}
