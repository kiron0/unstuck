function small(random: Random) {
  return `${random(1, 9)} ${random(1, [12, 60, 300][random(0, 2)])}`
}

function large(random: Random) {
  return `${random(1, 9)} ${random(900000, 1000000)}`
}

function edges() {
  return [
    "1 1",
    "9 1",
    "1 3",
    "1 9",
    "9 9",
    "1 729",
    "1 531441",
    "1 1000000",
    "8 1000000",
    "5 625",
    "1 999983",
    "7 999983",
    "3 999999",
    "1 999999",
    "9 1000",
    "6 1458",
  ]
}
