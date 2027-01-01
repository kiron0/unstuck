function small(random: Random) {
  const top = random(2, 20)
  return `${random(1, 60)} ${random(1, top)} ${random(1, top)} ${random(1, top)}`
}

function large(random: Random) {
  return `${random(500000000, 1000000000)} ${random(1, 100000)} ${random(1, 100000)} ${random(1, 100000)}`
}

function edges(random: Random) {
  const n = 1000000000
  return [
    "1 1 1 1",
    "1 9 7 8",
    "5 6 6 6",
    "8 2 3 4",
    "22 2 3 5",
    `${n} 1 1 1`,
    `${n} 100000 100000 100000`,
    `${n} 99999 99998 99997`,
    `${n} 99991 99989 99971`,
    `${n} 1 100000 99999`,
    `${n} 2 3 5`,
    `${n} 100000 50000 25000`,
    `900000 ${random(1, 1000)} ${random(1, 1000)} ${random(1, 1000)}`,
  ]
}
