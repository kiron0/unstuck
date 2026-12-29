function small(random: Random) {
  return random(1, 4) === 1 ? `${random(1, 200)} ${random(1, 1000)}` : `${random(1, 8)} ${random(1, 4)}`
}

function large() {
  return "720720 999999"
}

function edges(random: Random) {
  return ["1 1", "1 1000000", "2 1000000", "1000000 1", "1000000 1000000", "999983 1000000", "1000000 2", "524288 999983", "2 2", "12 2", "2310 1000000", "2048 999999", "2499 1000000", `${random(1000, 2500)} ${random(1, 1000000)}`]
}
