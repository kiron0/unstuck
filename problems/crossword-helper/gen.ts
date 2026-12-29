function letters(random: Random, length: number, kinds: number) {
  return Array.from({ length }, () => String.fromCharCode(96 + random(1, kinds))).join("")
}

function hide(random: Random, word: string) {
  const signs = [...word]
  for (let i = random(0, 2); i > 0; i--) signs[random(0, word.length - 1)] = "?"
  return signs.join("")
}

function build(words: Iterable<string>, patterns: string[]) {
  const list = [...new Set(words)]
  return `${list.length} ${patterns.length}\n${list.join("\n")}\n${patterns.join("\n")}`
}

function small(random: Random) {
  const kinds = random(1, 3)
  const longest = random(1, 4)
  const words = Array.from({ length: random(1, 9) }, () => letters(random, random(1, longest), kinds))
  const patterns = Array.from({ length: random(1, 7) }, () =>
    hide(random, random(0, 1) ? words[random(0, words.length - 1)] : letters(random, random(1, longest), kinds)),
  )
  return build(words, patterns)
}

function large(random: Random) {
  const words = Array.from({ length: 100000 }, () => letters(random, 5, 12))
  return build(words, Array.from({ length: 5000 }, () => hide(random, words[random(0, 99999)])))
}

function edges(random: Random) {
  const letter = (i: number) => String.fromCharCode(97 + (i % 26))
  const pairs = Array.from({ length: 676 }, (_, i) => letter(i) + letter(Math.floor(i / 26)))
  const long = Array.from({ length: 25000 }, () => letters(random, 20, 2))
  return [
    "1 1\na\n?",
    "1 1\nab\na",
    "1 2\nab\n??\nabc",
    "3 2\na\nb\nab\n?\n??",
    build(pairs.map((pair) => pair + "a".repeat(18)), Array.from({ length: 5000 }, (_, i) => "??" + "a".repeat(17) + letter(i))),
    build(["a".repeat(20)], Array.from({ length: 5000 }, () => "a".repeat(9) + "??" + "a".repeat(9))),
    build(long, Array.from({ length: 5000 }, () => hide(random, long[random(0, 24999)]))),
    build(Array.from({ length: 100000 }, (_, i) => letter(i) + letter(Math.floor(i / 26)) + letter(Math.floor(i / 676)) + letter(Math.floor(i / 17576))), Array.from({ length: 5000 }, (_, i) => `??${letter(i)}${letter(i % 5)}`)),
    build(Array.from({ length: 500 }, () => letters(random, random(1, 5), 4)), Array.from({ length: 500 }, () => hide(random, letters(random, random(1, 5), 4)))),
  ]
}
