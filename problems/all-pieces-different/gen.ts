function word(random: Random, length: number, kinds: number) {
  return Array.from({ length }, () => String.fromCharCode(96 + random(1, kinds))).join("")
}

function small(random: Random) {
  return word(random, random(1, 11), random(1, 4))
}

function large(random: Random) {
  return word(random, 16, random(1, 3))
}

function edges(random: Random) {
  return [
    "q",
    "zz",
    "abaa",
    "abab",
    "a".repeat(16),
    "ab".repeat(8),
    "abc".repeat(5),
    "aabb".repeat(4),
    "abcdefghijklmnop",
    `${"a".repeat(8)}${"b".repeat(8)}`,
    `${"a".repeat(15)}b`,
    "abbabaabbaababba",
    word(random, 16, 2),
    word(random, 16, 5),
  ]
}
