function small(random: Random) {
  const most = [6, 20, 60][random(0, 2)]
  const a = random(1, most)
  const b = random(1, most)
  return `${a} ${b} ${random(1, Math.max(a, b) + (random(1, 8) === 1 ? 3 : 0))}`
}

function large(random: Random) {
  return `${random(900000, 1000000)} ${random(900000, 1000000)} ${random(1, 900000)}`
}

function edges() {
  return [
    "1 1 1",
    "1 1 2",
    "7 7 3",
    "1000000 1000000 1000000",
    "1000000 1000000 500000",
    "1000000 1 999999",
    "1 1000000 500000",
    "999999 1000000 500000",
    "1000000 999999 499999",
    "1000000 999998 499999",
    "1000000 999998 500000",
    "999983 1000000 1",
    "618033 1000000 777777",
    "300 299 150",
    "297 300 153",
    "4 8 1000000",
  ]
}
