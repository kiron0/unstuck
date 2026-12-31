function small(random: Random) {
  return `${random(1, 7)} ${random(1, 8)}`
}

function large(random: Random) {
  return `10 ${random(5, 10)}`
}

function edges() {
  return ["1 1", "1 10", "2 1", "2 2", "7 1", "7 3", "9 9", "10 1", "10 2", "10 4", "10 9", "10 10"]
}
