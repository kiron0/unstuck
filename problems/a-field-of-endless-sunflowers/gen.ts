function digits(random: Random, length: number) {
  return random(1, 9) + Array.from({ length: length - 1 }, () => random(0, 9)).join("")
}

function small(random: Random) {
  const number = () => (random(1, 8) === 1 ? "0" : digits(random, random(1, [2, 8, 40][random(0, 2)])))
  return `${number()}\n${number()}`
}

function large(random: Random) {
  return `${digits(random, 2000)}\n${digits(random, 2000)}`
}

function edges(random: Random) {
  return [
    "0\n0",
    "1\n1",
    `0\n${"9".repeat(2000)}`,
    `${digits(random, 2000)}\n0`,
    `1\n${digits(random, 2000)}`,
    `${"9".repeat(2000)}\n${"9".repeat(2000)}`,
    `1${"0".repeat(1999)}\n1${"0".repeat(1999)}`,
    `${digits(random, 2000)}\n${random(2, 9)}`,
    `${digits(random, 17)}\n${digits(random, 1999)}`,
    `${"3".repeat(1500)}\n${"3".repeat(700)}`,
  ]
}
