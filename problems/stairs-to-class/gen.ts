function small(random: Random) {
  return String(random(1, 18))
}

function large(random: Random) {
  return `${random(900000000, 999999999)}${String(random(1, 999999999)).padStart(9, "0")}`
}

function edges() {
  return ["1", "2", "3", "4", "5", "6", "7", "1000000000000000000", "999999999999999999", "9007199254740991", "9007199254740992", "9007199254740993", "576460752303423488", "576460752303423487"]
}
