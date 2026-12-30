function small(random: Random) {
  const a = random(1, 10 ** random(1, 5))
  return `${a} ${a + random(0, 40)}`
}

function large() {
  return "999999000000 1000000000000"
}

function edges(random: Random) {
  const top = 1000000000000
  const middle = random(1000, 900000) * 1000000 + random(0, 999999)
  return [
    "1 1",
    "2 2",
    "1 2",
    "4 4",
    "1 1000001",
    "2 1000002",
    `${top} ${top}`,
    "999999999989 999999999989",
    "999966000289 999966000289",
    "999962000357 999962000361",
    `${middle} ${middle + 1000000}`,
    "1 30000",
    "49 121",
    "304599508537 304599509051",
    "1000000 1050000",
  ]
}
