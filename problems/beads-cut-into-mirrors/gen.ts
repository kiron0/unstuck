function beads(random: Random, length: number, kinds: number) {
  return Array.from({ length }, () => String.fromCharCode(97 + random(0, kinds - 1))).join("")
}

function small(random: Random) {
  return beads(random, random(1, 8), random(1, 4))
}

function large(random: Random) {
  return beads(random, 14, 2)
}

function edges(random: Random) {
  return [
    "a",
    "aa",
    "ab",
    "a".repeat(14),
    "ab".repeat(7),
    "abcdefghijklmn",
    "abcdefggfedcba",
    "aaaaaaabaaaaaa",
    beads(random, 14, 3),
  ]
}
