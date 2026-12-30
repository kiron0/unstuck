function word(random: Random, length: number, kinds: number) {
  return Array.from({ length }, () => String.fromCharCode(97 + random(0, kinds - 1))).join("")
}

function table(random: Random, n: number, longest: number, kinds: number) {
  return [n, ...Array.from({ length: n }, () => word(random, random(1, longest), kinds))].join("\n")
}

function small(random: Random) {
  return table(random, random(1, 12), random(1, 5), random(1, 4))
}

function large(random: Random) {
  return table(random, 50000, 19, 3)
}

function edges(random: Random) {
  return [
    "1\na",
    `1\n${word(random, 500000, 26)}`,
    `2\n${word(random, 250000, 1)}\n${word(random, 249999, 1)}`,
    `50000\n${Array.from({ length: 50000 }, () => "abcdefghij").join("\n")}`,
    table(random, 50000, 19, 26),
    `4\nbc\nad\nda\ncb`,
    table(random, 1000, 6, 5),
  ]
}
