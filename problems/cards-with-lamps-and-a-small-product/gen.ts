function small(random: Random) {
  return String(random(1, 14))
}

function large(random: Random) {
  return String(random(40, 60))
}

function edges() {
  return [1, 2, 3, 4, 16, 29, 30, 31, 32, 33, 45, 59, 60].map(String)
}
