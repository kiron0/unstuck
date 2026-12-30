function text(random: Random, length: number, kinds: number) {
  return Array.from({ length }, () => String.fromCharCode(97 + random(0, kinds - 1))).join("")
}

function build(line: string, words: string[]) {
  return [line, words.length, ...words].join("\n")
}

function small(random: Random) {
  const kinds = random(1, 5)
  const words = Array.from({ length: random(1, 6) }, () => text(random, random(1, 5), kinds))
  return build(text(random, random(1, 14), kinds), words)
}

function large(random: Random) {
  return build(text(random, 200000, 26), Array.from({ length: 20000 }, () => text(random, 10, 26)))
}

function edges(random: Random) {
  const n = 200000
  const line = text(random, n, 3)
  return [
    "a\n1\na",
    "a\n2\nb\naa",
    build("a".repeat(n), ["a".repeat(n)]),
    build("a".repeat(n - 1), ["a".repeat(n)]),
    build(line, [line]),
    build(text(random, n, 26), Array.from({ length: 100000 }, () => text(random, 2, 26))),
    build(`${"ab".repeat(n / 2 - 1)}cd`, Array.from({ length: 1000 }, () => `${text(random, 100, 2)}cd`)),
    build(text(random, 1000, 4), Array.from({ length: 1000 }, () => text(random, random(1, 180), 4))),
  ]
}
