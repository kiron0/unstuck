function text(random: Random, length: number, kinds: number) {
  return Array.from({ length }, () => String.fromCharCode(96 + random(1, kinds))).join("")
}

function build(word: string, papers: string[]) {
  return [papers.length, word, ...papers].join("\n")
}

function small(random: Random) {
  const kinds = [2, 4, 7][random(0, 2)]
  const papers = Array.from({ length: random(1, 5) }, () => text(random, random(1, 4), kinds))
  return build(text(random, random(1, 6), kinds), papers)
}

function large(random: Random) {
  return build(text(random, 15, 26), Array.from({ length: 50 }, () => text(random, random(4, 10), 26)))
}

function edges(random: Random) {
  const abc = "abcdefghijklmno"
  const list = (length: number, paper: (i: number) => string) => Array.from({ length }, (_, i) => paper(i))
  return [
    build("a", ["a"]),
    build("a", ["b"]),
    build("aaaaaaaaaaaaaaa", ["a"]),
    build("aaaaaaaaaaaaaaa", ["aaaaaaa", "aaaa"]),
    build(abc, list(15, (i) => abc[i])),
    build(abc, list(50, (i) => abc[i % 15] + abc[(i * 7 + 3) % 15])),
    build(abc, list(50, () => text(random, 3, 15))),
    build(abc, list(50, () => text(random, 5, 15))),
    build(abc, list(50, () => text(random, 10, 15))),
    build(abc, list(50, () => text(random, 10, 14))),
    build("aabbccddeeffggh", list(50, () => text(random, 4, 8))),
    build(text(random, 15, 5), list(50, () => text(random, random(1, 2), 5))),
  ]
}
