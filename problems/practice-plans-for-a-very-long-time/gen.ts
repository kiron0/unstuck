function small(random: Random) {
  return String(random(1, random(0, 1) ? 10 : 400))
}

function large(random: Random) {
  return String(random(10 ** 11, 10 ** 12))
}

function edges(random: Random) {
  return [1, 2, 3, 4, 5, 9, 10, 1000, 99999, 2 ** 20, 2 ** 39, 2 ** 39 - 1, 10 ** 12, 10 ** 12 - 1, 10 ** 9 + 7, random(1, 200000)].map(String)
}
