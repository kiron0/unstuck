function small(random: Random) {
  const wait = random(1, 6)
  return `${random(1, 60)} ${wait} ${wait + random(1, 9)}`
}

function large(random: Random) {
  const wait = random(1, 50000)
  return `${random(190000, 200000)} ${wait} ${wait + random(1, 100000)}`
}

function edges(random: Random) {
  return [
    "1 1 2",
    "2 1 2",
    "4 1 2",
    "5 4 5",
    "6 4 5",
    "6 199999 200000",
    "200000 1 2",
    "200000 1 200000",
    "200000 199999 200000",
    "200000 1 3",
    "200000 100000 100001",
    "200000 2 30",
    `1400 ${random(1, 5)} ${random(6, 300)}`,
  ]
}
