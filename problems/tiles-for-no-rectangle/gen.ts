const CARMICHAEL = [561, 1105, 1729, 2465, 2821, 6601, 8911, 294409, 56052361, 118901521, 172947529, 216821881]
const STRONG = [2047, 1373653, 25326001, 3215031751, 2152302898747, 3474749660383, 341550071728321]

function build(boxes: (number | bigint | string)[]) {
  return [boxes.length, ...boxes].join("\n")
}

function huge(random: Random) {
  return BigInt(random(100000000, 999999999)) * 1000000000n + BigInt(random(0, 999999999))
}

function small(random: Random) {
  return build(Array.from({ length: random(1, 8) }, () => {
    const kind = random(0, 5)
    if (kind === 0) return CARMICHAEL[random(0, CARMICHAEL.length - 1)]
    if (kind === 1) return STRONG[random(0, 3)]
    if (kind === 2) return random(1, 1000000000)
    if (kind === 3) return random(2, 3000) ** 2
    return random(1, 100)
  }))
}

function large(random: Random) {
  return build(Array.from({ length: 1000 }, () => huge(random) | 1n))
}

function edges(random: Random) {
  const top = "1000000000000000000"
  const big = "999999999999999989"
  return [
    "1\n1",
    build([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 37, 38, 39, 41, 1369, 1681]),
    build([top, big, "999999999999999999", "999999998000000001", "999999874000003969"]),
    build([...CARMICHAEL, ...STRONG, "3825123056546413051", "318665857834031151167461"].filter((n) => BigInt(n) <= BigInt(top))),
    build(Array.from({ length: 1000 }, () => big)),
    build(Array.from({ length: 1000 }, (_, i) => BigInt(big) - 2n * BigInt(i))),
    build(Array.from({ length: 1000 }, (_, i) => i + 1)),
    build(Array.from({ length: 100 }, (_, i) => 999999999989 - 2 * i)),
    build(Array.from({ length: 90 }, () => random(1, 1000000) * random(1, 1000000))),
  ]
}
