function small(random: Random) {
  const most = [5, 100, 1000000000][random(0, 2)]
  return `${random(1, [6, 40, 3000][random(0, 2)])} ${random(1, most)} ${random(1, most)}`
}

function large(random: Random) {
  const n = BigInt(random(500000000, 999999999)) * 1000000000n + BigInt(random(0, 999999999))
  return `${n} ${random(1, 1000000000)} ${random(1, 1000000000)}`
}

function edges() {
  const top = 10n ** 18n
  const most = 1000000000
  return [
    "1 1 1",
    `1 ${most} 7`,
    `2 ${most} ${most}`,
    `3 1 ${most}`,
    `${top} 1 1`,
    `${top} ${most} ${most}`,
    `${top - 1n} ${most} ${most}`,
    `${top - 1n} 2 3`,
    `${2n ** 59n} 2 1`,
    `${2n ** 59n - 1n} 3 5`,
    `${2n * 1000000006n} 123456789 987654321`,
    `${2n * 1000000006n + 1n} 123456789 987654321`,
    "99999 17 19",
    "100000 17 19",
  ]
}
