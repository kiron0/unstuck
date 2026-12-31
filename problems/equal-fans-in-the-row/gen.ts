function row(random: Random, n: number, red: number) {
  return Array.from({ length: n }, () => (random(1, 100) <= red ? "R" : "B")).join("")
}

function small(random: Random) {
  return row(random, random(1, 14), random(20, 80))
}

function large(random: Random) {
  return row(random, 200000, 50)
}

function edges(random: Random) {
  const n = 200000
  return [
    "R",
    "B",
    "RB",
    "R".repeat(n),
    "B".repeat(n),
    "RB".repeat(n / 2),
    "B".repeat(n / 2) + "R".repeat(n / 2),
    `${"R".repeat(n - 1)}B`,
    row(random, n, 55),
    row(random, 3000, 48),
    row(random, 2999, 60),
  ]
}
