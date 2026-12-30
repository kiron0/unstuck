function word(random: Random, length: number, kinds: number) {
  return Array.from({ length }, () => String.fromCharCode(97 + random(0, kinds - 1))).join("")
}

function build(random: Random, names: string[], texts: string[], most: number) {
  const things = [...new Set(names)].map((name) => `${name} ${random(0, most)}`)
  return [`${things.length} ${texts.length}`, ...things, ...texts].join("\n")
}

function small(random: Random) {
  const kinds = random(1, 3)
  const names = Array.from({ length: random(1, 12) }, () => word(random, random(1, 5), kinds))
  const texts = Array.from({ length: random(1, 8) }, () => (random(0, 3) ? names[random(0, names.length - 1)].slice(0, random(1, 3)) : word(random, random(1, 4), kinds)))
  return build(random, names, texts, random(0, 1) ? 2 : 50)
}

function large(random: Random) {
  const names = Array.from({ length: 28000 }, () => word(random, 7, 4))
  return build(random, names, Array.from({ length: 66000 }, () => word(random, 3, 4)), 1000000000)
}

function edges(random: Random) {
  return [
    build(random, ["a"], ["a", "aa", "b"], 0),
    build(random, ["a".repeat(200000)], ["a".repeat(200000)], 5),
    build(random, Array.from({ length: 630 }, (_, i) => "b".repeat(i + 1)), Array.from({ length: 630 }, (_, i) => "b".repeat(i + 1)), 3),
    build(random, Array.from({ length: 50000 }, () => word(random, 4, 26)), Array.from({ length: 100000 }, () => word(random, 2, 26)), 1),
    build(random, Array.from({ length: 200 }, () => word(random, random(1, 9), 2)), Array.from({ length: 400 }, () => word(random, random(1, 6), 2)), 4),
    build(random, Array.from({ length: 20 }, () => word(random, 9900, 26)), [word(random, 100000, 26), "q"], 9),
  ]
}
