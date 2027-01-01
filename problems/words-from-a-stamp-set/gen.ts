function word(random: Random, length: number, kinds: number) {
  return Array.from({ length }, () => String.fromCharCode(96 + random(1, kinds))).join("")
}

function small(random: Random) {
  return word(random, random(1, 6), random(1, 26))
}

function large(random: Random) {
  return word(random, 9, random(9, 26))
}

function edges(random: Random) {
  return [
    "q",
    "aa",
    "ab",
    "aba",
    "abcdefghi",
    "rstuvwxyz",
    "aaaaaaaaa",
    "aaaaabbbb",
    "aaabbbccc",
    "abcdefghh",
    "zyxwvutza",
    word(random, 7, 3),
    word(random, 7, 7),
    word(random, 9, 5),
  ]
}
