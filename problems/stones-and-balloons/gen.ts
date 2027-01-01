function small(random: Random) {
  const most = [5, 60, 2000][random(0, 2)]
  return String(random(-most, most))
}

function large(random: Random) {
  const sign = random(0, 1) ? "-" : ""
  return `${sign}${random(100000000, 999999999)}${String(random(0, 999999)).padStart(6, "0")}`
}

function edges() {
  const top = 1000000000000000
  return [
    "0",
    "1",
    "-1",
    "2",
    "-2",
    "-3",
    String(top),
    String(-top),
    String(top - 1),
    String(1 - top),
    String(2 ** 48),
    String(-(2 ** 49)),
    String((2 ** 50 - 1) / 3),
    String((-2 * (2 ** 48 - 1)) / 3),
    "9999",
    "-9999",
  ]
}
