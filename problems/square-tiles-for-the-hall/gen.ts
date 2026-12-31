function small(random: Random) {
  return `${random(1, 7)} ${random(1, 7)}`
}

function large(random: Random) {
  return `${random(10, 13)} ${random(10, 13)}`
}

function edges() {
  return ["1 1", "1 13", "13 1", "13 13", "11 13", "13 11", "12 13", "13 12", "10 13", "13 9", "7 8", "8 13", "11 12"]
}
