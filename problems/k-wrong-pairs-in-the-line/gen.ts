function small(random: Random) {
  const n = random(1, 7)
  return `${n} ${random(0, (n * (n - 1)) / 2 + 1)}`
}

function large(random: Random) {
  return `1000 ${random(9000, 10000)}`
}

function edges(random: Random) {
  return [
    "1 0",
    "1 1",
    "1 10000",
    "2 2",
    "8 14",
    "8 28",
    "1000 0",
    "1000 10000",
    "141 9870",
    "141 9871",
    "100 2475",
    `${random(150, 999)} ${random(5000, 9999)}`,
  ]
}
