function ring(random: Random, length: number, red: number) {
  return Array.from({ length }, () => (random(1, 100) <= red ? "r" : "b")).join("")
}

function small(random: Random) {
  return ring(random, random(1, 13), random(20, 80))
}

function large(random: Random) {
  return ring(random, 499999, 50)
}

function edges(random: Random) {
  const n = 500000
  return [
    "r",
    "b",
    "rb",
    "bb",
    "rrr",
    "rrbb",
    "brb",
    "r".repeat(n),
    "b".repeat(n - 1),
    "rb".repeat(n / 2),
    `${"rb".repeat(n / 2 - 1)}r`,
    `${"rb".repeat(n / 4)}${"br".repeat(n / 4)}`,
    `${"rb".repeat(n / 4)}${"br".repeat(n / 4 - 1)}b`,
    ring(random, n, 50),
    ring(random, 999, 50),
  ]
}
