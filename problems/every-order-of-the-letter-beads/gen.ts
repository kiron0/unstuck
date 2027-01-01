function word(random: Random, length: number, kinds: number) {
  const shift = random(0, 26 - kinds)
  return Array.from({ length }, () => String.fromCharCode(96 + shift + random(1, kinds))).join("")
}

function small(random: Random) {
  return word(random, random(1, 6), random(1, 6))
}

function large(random: Random) {
  return word(random, 8, 26)
}

function edges(random: Random) {
  return [
    "z",
    "aa",
    "zy",
    "aaaaaaaa",
    "hgfedcba",
    "abcdefgh",
    "zzzzaaaa",
    "aabbccdd",
    "baaaaaaa",
    "zazbzczd",
    word(random, 8, 2),
    word(random, 8, 4),
  ]
}
