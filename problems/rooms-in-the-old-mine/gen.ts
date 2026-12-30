function mine(random: Random, n: number, richest: number, front: (i: number) => number) {
  const gold = Array.from({ length: n }, () => random(1, richest))
  const lines = [n, gold.join(" ")]
  if (n > 1) lines.push(Array.from({ length: n - 1 }, (_, i) => front(i + 1)).join(" "))
  return lines.join("\n")
}

function small(random: Random) {
  const back = random(1, 10)
  return mine(random, random(1, 10), random(2, 30), (i) => random(Math.max(1, i + 1 - back), i))
}

function large(random: Random) {
  return mine(random, 3000, 1000000000, (i) => random(1, i))
}

function edges(random: Random) {
  const n = 3000
  const rich = 1000000000
  return [
    "1\n1000000000",
    "2\n1 1000000000\n1",
    mine(random, n, rich, (i) => i),
    mine(random, n, rich, () => 1),
    mine(random, n, rich, (i) => (i + 1) >> 1),
    mine(random, n, rich, (i) => (i % 2 ? i : Math.max(1, i - 1))),
    mine(random, n, 1, (i) => random(1, i)),
    mine(random, 14, rich, (i) => random(1, i)),
  ]
}
