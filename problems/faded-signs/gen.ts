function text(random: Random, length: number, least: number, most: number) {
  return Array.from({ length }, () => random(least, most)).join("")
}

function small(random: Random) {
  const digits = text(random, random(1, 6), 0, [2, 5, 9][random(0, 2)])
  const goals = [random(-20, 60), random(0, 9), Number(digits), random(-5, 5), -random(1, 100)]
  return `${digits}\n${goals[random(0, 4)]}`
}

function large(random: Random) {
  return `${text(random, 10, 1, 9)}\n${random(-50, 100)}`
}

function edges(random: Random) {
  return [
    "0\n0",
    "7\n7",
    "7\n8",
    "00\n0",
    "9999999999\n9999999999",
    "9999999999\n10000000000",
    "1999999999\n-10000000000",
    "0999999999\n-999999999",
    "0000000000\n0",
    "1111111111\n11",
    "1234567891\n-45",
    "9876543219\n100",
    "10000000\n0",
    "92333\n3",
    `${text(random, 8, 0, 3)}\n0`,
    `${text(random, 8, 1, 4)}\n${random(-10, 10)}`,
  ]
}
