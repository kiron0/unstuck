function build(words: string[]) {
  return `${words.length}\n${words.join("\n")}`
}

function letters(random: Random, length: number, kinds: number) {
  return Array.from({ length }, () => String.fromCharCode(96 + random(1, kinds))).join("")
}

function small(random: Random) {
  const kinds = random(1, 3)
  const longest = random(1, 7)
  return build(Array.from({ length: random(1, 14) }, () => letters(random, random(1, longest), kinds)))
}

function large(random: Random) {
  return build(Array.from({ length: 40000 }, () => letters(random, random(1, 14), 2)))
}

function edges(random: Random) {
  return [
    build(["a"]),
    build(["a", "ab"]),
    build(["ab", "ab"]),
    build(["aba", "a"]),
    build(["ab", "abxab", "abab", "ababab"]),
    build(["abc", "abcab", "ca", "cabca"]),
    build(Array.from({ length: 100000 }, () => "a")),
    build(Array.from({ length: 100000 }, () => "abc")),
    build(Array.from({ length: 770 }, (_, i) => "z".repeat(i + 1))),
    build(["ab".repeat(75000), "ab".repeat(75000)]),
    build(["a".repeat(299999), "a"]),
    build(Array.from({ length: 100000 }, () => letters(random, 3, 26))),
    build(Array.from({ length: 1900 }, () => letters(random, random(1, 12), 2))),
  ]
}
