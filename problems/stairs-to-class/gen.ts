function small(random: Random) {
  return String(random(1, 18))
}

function large(random: Random) {
  return `${random(900000000, 999999999)}${String(random(1, 999999999)).padStart(9, "0")}`
}
