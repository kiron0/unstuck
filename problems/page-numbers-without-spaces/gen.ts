function row(random: Random, n: number, zeros: number) {
  return Array.from({ length: n }, () => (random(1, 100) <= zeros ? 0 : random(1, 9))).join("")
}

function small(random: Random) {
  return `${random(1, 10 ** random(1, 4))}\n${row(random, random(1, 11), random(0, 25))}`
}

function large(random: Random) {
  return `1000000\n${row(random, 200000, 8)}`
}

function edges(random: Random) {
  return [
    "1\n1",
    "1000000\n0",
    `1000000\n${"1".repeat(200000)}`,
    `9\n${row(random, 200000, 0)}`,
    `26\n${"10".repeat(100000)}`,
    `100000\n${"100000".repeat(33333)}`,
    `1000000\n1${"0".repeat(6)}`,
    `9\n1${"0".repeat(3)}`,
    `999\n${row(random, 14, 5)}`,
  ]
}
