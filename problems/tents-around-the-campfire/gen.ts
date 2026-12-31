function camp(random: Random, n: number, fire: number, low: number, high: number) {
  const tents = new Set<number>()
  while (tents.size < n) tents.add(random(low, high))
  return `${n} ${fire}\n${[...tents].sort((a, b) => a - b).join(" ")}`
}

function small(random: Random) {
  return camp(random, random(1, 9), random(-9, 9), -8, 8)
}

function large(random: Random) {
  return camp(random, 200000, random(-1000, 1000), -1000000000, 1000000000)
}

function edges(random: Random) {
  const n = 200000
  const most = 1000000000
  const row = (fire: number, tent: (i: number) => number) => `${n} ${fire}\n${Array.from({ length: n }, (_, i) => tent(i)).join(" ")}`
  return [
    "1 5\n5",
    "2 0\n-1000000000 1000000000",
    "2 1000000000\n-1000000000 1000000000",
    row(0, (i) => i - n / 2),
    row(-most, (i) => i + 1),
    row(most, (i) => i - n),
    row(n - 1, (i) => 2 * i),
    camp(random, 3000, 10, -1500, 1600),
    camp(random, 3000, -most, -most, most),
  ]
}
