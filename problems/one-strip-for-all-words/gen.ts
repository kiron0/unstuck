function word(random: Random, length: number, kinds: number) {
  return Array.from({ length }, () => String.fromCharCode(97 + random(0, kinds - 1))).join("")
}

function build(words: string[]) {
  return [words.length, ...words].join("\n")
}

function pieces(random: Random, n: number, long: number, kinds: number, size: number) {
  const strip = word(random, long, kinds)
  return Array.from({ length: n }, () => {
    const length = random(Math.ceil(size / 2), size)
    const start = random(0, long - length)
    return strip.slice(start, start + length)
  })
}

function small(random: Random) {
  const kinds = random(1, 3)
  if (random(0, 1)) return build(pieces(random, random(1, 6), 14, kinds, random(1, 7)))
  return build(Array.from({ length: random(1, 5) }, () => word(random, random(1, 5), kinds)))
}

function large(random: Random) {
  return build(pieces(random, 14, 300, 3, 50))
}

function edges(random: Random) {
  return [
    build(["a"]),
    build(Array.from({ length: 14 }, () => "b".repeat(50))),
    build(Array.from({ length: 14 }, (_, i) => "c".repeat(i + 1))),
    build(Array.from({ length: 14 }, (_, i) => `${"a".repeat(35 + i)}b${"a".repeat(14 - i)}`)),
    build(Array.from({ length: 14 }, () => word(random, 50, 26))),
    build(Array.from({ length: 14 }, () => word(random, 5, 2))),
    build(Array.from({ length: 6 }, () => word(random, 4, 2))),
  ]
}
