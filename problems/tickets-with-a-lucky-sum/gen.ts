function digits(random: Random, length: number) {
  return random(1, 9) + Array.from({ length: length - 1 }, () => random(0, 9)).join("")
}

function small(random: Random) {
  return `${digits(random, random(1, 4))}\n${random(1, random(1, 2) === 1 ? 6 : 40)}`
}

function large(random: Random) {
  return `${digits(random, 10000)}\n${random(80, 100)}`
}

function edges(random: Random) {
  return [
    "1\n1",
    "1\n2",
    "9\n100",
    "99999\n45",
    "10000\n1",
    `${"9".repeat(10000)}\n100`,
    `${"9".repeat(10000)}\n9`,
    `1${"0".repeat(9999)}\n1`,
    `1${"0".repeat(9999)}\n97`,
    `${digits(random, 10000)}\n1`,
    `${digits(random, 10)}\n91`,
    `${digits(random, 5)}\n7`,
  ]
}
