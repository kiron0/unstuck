function word(random: Random, length: number, kinds: number) {
  return Array.from({ length }, () => String.fromCharCode(96 + random(1, kinds))).join("")
}

function backwards(text: string) {
  return [...text].reverse().join("")
}

function small(random: Random) {
  const ends = word(random, random(0, 3), 2)
  return ends + word(random, random(1, 12), random(1, 3)) + backwards(ends)
}

function large(random: Random) {
  const ends = word(random, 100000, 26)
  const inner = word(random, 100000, 2)
  return ends + inner + backwards(inner) + word(random, 99999, 2) + "z" + backwards(ends)
}

function edges(random: Random) {
  const most = 500000
  const half = word(random, 200000, 26)
  return [
    "q",
    "ab",
    "ba",
    "aa",
    "abba",
    "baab",
    "cabac",
    "aabaab",
    "a".repeat(most),
    `${"a".repeat(most - 1)}b`,
    `b${"a".repeat(most - 1)}`,
    "ab".repeat(most / 2),
    "ba".repeat(most / 2),
    `${"a".repeat(250000)}b${"a".repeat(249998)}c`,
    half + backwards(half),
    `x${half}${backwards(half)}`,
    word(random, most, 26),
    word(random, 50, 2),
  ]
}
