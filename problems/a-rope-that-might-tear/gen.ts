function small(random: Random) {
  return `${random(1, random(0, 1) ? 20 : 150)} ${random(1, 6)}`
}

function large(random: Random) {
  return `${random(999000, 1000000)} ${random(2, 4)}`
}

function edges(random: Random) {
  return [
    "1 1",
    "1 100",
    "300 1",
    "300 2",
    "255 8",
    "256 8",
    "255 100",
    "210 2",
    "211 2",
    "300 9",
    "1000000 1",
    "1000000 2",
    "1000000 100",
    "1000000 20",
    "524287 19",
    "524288 19",
    `${random(1, 1000000)} ${random(1, 100)}`,
  ]
}
