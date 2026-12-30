function word(random: Random, length: number, kinds: number) {
  return Array.from({ length }, () => String.fromCharCode(97 + random(0, kinds - 1))).join("")
}

function hidden(random: Random, n: number, sign: string, kinds: number) {
  let row = ""
  while (row.length < n) row += random(0, 2) ? sign.slice(0, random(1, sign.length)) : random(0, 1) ? sign : word(random, random(1, 3), kinds)
  return `${row.slice(0, n)}\n${sign}`
}

function small(random: Random) {
  const kinds = random(1, 3)
  return hidden(random, random(1, 30), word(random, random(1, 7), kinds), kinds)
}

function large(random: Random) {
  return hidden(random, 500000, word(random, 40, 2), 2)
}

function edges(random: Random) {
  const many = "a".repeat(500000)
  return [
    "a\na",
    "a\naa",
    `${many}\n${"a".repeat(250000)}`,
    `${many}\n${"a".repeat(249999)}b`,
    `${many}\n${many}`,
    `${"ab".repeat(250000)}\n${"ab".repeat(1000)}a`,
    `${word(random, 500000, 26)}\n${word(random, 2, 26)}`,
    hidden(random, 3000, "aabaaab", 2),
  ]
}
