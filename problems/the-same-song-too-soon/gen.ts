function day(random: Random, n: number, k: number, most: number) {
  return `${n} ${k}\n${Array.from({ length: n }, () => random(1, most)).join(" ")}`
}

function small(random: Random) {
  const n = random(1, 12)
  return day(random, n, random(1, n), random(1, 7))
}

function large(random: Random) {
  return day(random, 200000, random(1000, 100000), 150000)
}

function edges(random: Random) {
  const n = 200000
  const row = (k: number, song: (i: number) => number) => `${n} ${k}\n${Array.from({ length: n }, (_, i) => song(i)).join(" ")}`
  return [
    "1 1\n1000000000",
    "2 1\n3 3",
    row(1, () => 7),
    row(n, (i) => i + 1),
    row(n, (i) => 1000000000 - i),
    row(99999, (i) => (i % 100000) + 1),
    row(100000, (i) => (i % 100000) + 1),
    row(n / 2, (i) => 5000 * (Math.min(i, n - 1 - i) + 1)),
    day(random, 3000, 40, 100),
    day(random, 3000, 3000, 2000),
  ]
}
