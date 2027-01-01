function word(random: Random, length: number, kinds: number) {
  const letters = Array.from({ length: kinds }, () => String.fromCharCode(96 + random(1, 26)))
  return Array.from({ length }, () => letters[random(0, kinds - 1)]).join("")
}

function small(random: Random) {
  return word(random, random(1, 10), random(1, 8))
}

function large(random: Random) {
  return Array.from({ length: 100000 }, () => String.fromCharCode(96 + random(1, 26))).join("")
}

function edges(random: Random) {
  const n = 100000
  const all = "abcdefghijklmnopqrstuvwxyz"
  return [
    "q",
    "az",
    "zz",
    "xyx",
    "afzaf",
    all,
    "a".repeat(n),
    "ax".repeat(n / 2),
    "axf".repeat(33333),
    all.repeat(3846),
    "fgsx".repeat(n / 4),
    word(random, n, 3),
    word(random, n, 6),
  ]
}
