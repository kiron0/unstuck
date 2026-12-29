function small(random: Random) {
  return `${random(1, 9)} ${random(1, 20)}`
}

function large() {
  return "100000 20"
}

function edges(random: Random) {
  return ["1 1", "1 20", "2 1", "2 20", "3 20", "21 20", "20 20", "22 20", "100000 1", "99999 19", "65536 1", "2000 20", "1999 7", `${random(1000, 2000)} ${random(1, 20)}`]
}
