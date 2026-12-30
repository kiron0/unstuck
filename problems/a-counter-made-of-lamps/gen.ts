function range(random: Random, start: number, most: number) {
  return `${start} ${start + random(0, most)}`
}

function small(random: Random) {
  if (random(0, 1)) return range(random, random(0, 40), 40)
  return range(random, 2 ** random(1, 46) - random(0, 1), 200)
}

function large(random: Random) {
  return `${random(0, 1000000) * 1000000 + random(0, 999999)} ${random(90000000, 99999999) * 1000000 + random(0, 999999)}`
}

function edges(random: Random) {
  const most = 100000000000000
  return [
    "0 0",
    "1 1",
    `0 ${most}`,
    `${most} ${most}`,
    `${2 ** 46 - 1} ${2 ** 46}`,
    `0 ${2 ** 46 - 1}`,
    `1 ${2 ** 32}`,
    `${2 ** 31 - 50} ${2 ** 31 + 50}`,
    `${most - random(1, 90000)} ${most}`,
  ]
}
