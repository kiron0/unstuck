function long(random: Random, digits: number) {
  return `${random(1, 9)}${Array.from({ length: digits - 1 }, () => random(0, 9)).join("")}`
}

function small(random: Random) {
  const big = random(0, 1)
  return `${random(1, big ? 1000000000 : 30)} ${random(1, big ? 90000000 : 30)}\n${long(random, random(1, 3))}`
}

function large(random: Random) {
  return `${random(900000000, 1000000000)} ${random(89000000, 90000000)}\n${long(random, 100000)}`
}

function edges(random: Random) {
  const d = 100000
  return [
    "1 1\n1",
    "1000000000 1\n9",
    "1000000000 90000000\n1",
    "89999999 90000000\n9999",
    `999999999 89999999\n${"9".repeat(d)}`,
    `2 89999999\n1${"0".repeat(d - 1)}`,
    `10 1024\n${long(random, d)}`,
    `90000000 90000000\n${long(random, d)}`,
    `7 89999999\n${"1".repeat(d)}`,
  ]
}
