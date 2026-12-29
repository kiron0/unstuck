function text(random: Random, length: number, letters: string) {
  return Array.from({ length }, () => letters[random(0, letters.length - 1)]).join("")
}

function small(random: Random) {
  const word = text(random, random(1, 6), ["a", "ab", "xyz", "abcdefghijklmnopqrstuvwxyz"][random(0, 3)])
  return `${word}\n${random(1, 25)}`
}

function large(random: Random) {
  return `${text(random, 15, "abcdefghijklmnopqrstuvwxyz")}\n999999999999999`
}

function edges(random: Random) {
  const n = 1000000000000000
  return [
    "a\n1",
    "zz\n1",
    `z\n${n}`,
    `${"a".repeat(15)}\n${n}`,
    `${"ab".repeat(7)}a\n${n}`,
    `${"a".repeat(14)}b\n${n - 1}`,
    `abcdefghijklmno\n${n}`,
    `${text(random, 15, "ab")}\n${2 ** 49}`,
    `${text(random, 15, "ab")}\n${2 ** 49 - 1}`,
    `${text(random, 9, "ab")}\n1200`,
    `aabaaab\n1111`,
    `${"a".repeat(15)}\n15`,
  ]
}
