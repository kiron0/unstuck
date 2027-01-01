function word(random: Random, length: number, kinds: number) {
  return Array.from({ length }, () => String.fromCharCode(96 + random(1, kinds))).join("")
}

function small(random: Random) {
  return word(random, random(1, 16), random(1, 9))
}

function large(random: Random) {
  return word(random, 200000, 20)
}

function edges(random: Random) {
  const n = 200000
  const all = "abcdefghijklmnopqrst"
  return [
    "t",
    "aa",
    "ab",
    "ttt",
    all,
    all + all,
    `${all}a${all}`,
    "a".repeat(n),
    "ab".repeat(n / 2),
    all.repeat(n / 20),
    `${"a".repeat(99999)}bcd${"a".repeat(99998)}`,
    word(random, n, 2),
    word(random, n, 12),
    word(random, 500, 20),
    word(random, 500, 5),
  ]
}
