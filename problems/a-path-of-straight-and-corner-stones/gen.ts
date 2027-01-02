function small(random: Random) {
  return String(random(1, 12))
}

function large(random: Random) {
  return String(BigInt(random(1, 1000000000)) * BigInt(random(1, 1000000000)))
}

function edges() {
  const top = 10n ** 18n
  return [1n, 2n, 3n, 4n, 5n, 12n, 13n, 1000n, 1000000006n, 1000000007n, 1000000008n, 2n ** 59n, 2n ** 59n + 1n, top - 1n, top].map(String)
}
