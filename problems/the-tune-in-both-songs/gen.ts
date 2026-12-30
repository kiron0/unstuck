function word(random: Random, length: number, kinds: number) {
  return Array.from({ length }, () => String.fromCharCode(97 + random(0, kinds - 1))).join("")
}

function borrowed(random: Random, n: number, tune: number, kinds: number) {
  const part = word(random, tune, kinds)
  const song = () => {
    const front = random(0, n - tune)
    return word(random, front, kinds) + part + word(random, n - tune - front, kinds)
  }
  return `${song()}\n${song()}`
}

function small(random: Random) {
  const kinds = random(1, 4)
  return `${word(random, random(1, 14), kinds)}\n${word(random, random(1, 14), kinds)}`
}

function large(random: Random) {
  return borrowed(random, 200000, 5000, 2)
}

function edges(random: Random) {
  const many = "a".repeat(199999)
  return [
    "a\na",
    "a\nb",
    `${many}a\n${many}a`,
    `${many}b\nb${many}`,
    `${"ab".repeat(100000)}\n${"abb".repeat(66666)}`,
    `${"abc".repeat(66666)}\n${"de".repeat(100000)}`,
    `${word(random, 200000, 26)}\n${word(random, 200000, 26)}`,
    borrowed(random, 700, 40, 2),
  ]
}
