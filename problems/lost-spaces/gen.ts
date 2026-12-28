function build(text: string, words: Iterable<string>) {
  const list = [...new Set(words)]
  return `${text}\n${list.length}\n${list.join("\n")}`
}

function letters(random: Random, length: number, kinds: number) {
  return Array.from({ length }, () => String.fromCharCode(96 + random(1, kinds))).join("")
}

function small(random: Random) {
  const kinds = random(1, 3)
  const words = Array.from({ length: random(1, 9) }, () => letters(random, random(1, 4), kinds))
  if (random(0, 3) === 0) return build(letters(random, random(1, 12), kinds), words)
  let text = ""
  const most = random(1, 13)
  while (!text || text.length < most - 4) text += words[random(0, words.length - 1)]
  return build(text, words)
}

function large(random: Random) {
  const words = Array.from({ length: 50000 }, () => letters(random, random(1, 9), 4))
  return build(letters(random, 5000, 4), [..."abcd", ...words])
}

function edges(random: Random) {
  const list = (n: number, word: (i: number) => string) => Array.from({ length: n }, (_, i) => word(i))
  return [
    "a\n1\na",
    "a\n1\nb",
    "ab\n1\nabc",
    "aaaa\n2\na\naa",
    "aaaaa\n2\naa\naaaa",
    build("a".repeat(5000), list(999, (i) => "a".repeat(i + 1))),
    build("a".repeat(4999), ["aa", "aaaa", "aaaaaa"]),
    build("a".repeat(4999) + "b", list(999, (i) => "a".repeat(i + 1))),
    build("ab".repeat(2500), ["a", "b", "ab", "ba", "aba", "bab"]),
    build("abcde".repeat(1000), ["ab", "cde", "abc", "de"]),
    build("z".repeat(5000), ["z".repeat(5000), "z"]),
    build(letters(random, 5000, 26), list(26, (i) => String.fromCharCode(97 + i))),
  ]
}
