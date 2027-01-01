function word(random: Random, length: number, kinds: number) {
  return Array.from({ length }, () => String.fromCharCode(96 + random(1, kinds))).join("")
}

function build(box: string, points: number[], words: string[]) {
  return [words.length, box, points.join(" "), ...words].join("\n")
}

function list<T>(length: number, item: (i: number) => T) {
  return Array.from({ length }, (_, i) => item(i))
}

function small(random: Random) {
  const kinds = random(1, 5)
  return build(
    word(random, random(1, 14), kinds),
    list(26, () => random(0, 9)),
    list(random(1, 7), () => word(random, random(1, 5), kinds)),
  )
}

function large(random: Random) {
  return build(
    word(random, 100, 12),
    list(26, () => random(1, 10)),
    list(14, () => word(random, random(8, 15), 12)),
  )
}

function edges(random: Random) {
  const all = "abcdefghijklmnopqrstuvwxyz"
  return [
    build("a", list(26, () => 1), ["a"]),
    build("a", list(26, () => 1), ["b"]),
    build("z", list(26, () => 0), ["z", "z"]),
    build("aab", list(26, () => 10), ["a", "a", "a", "b"]),
    build("aaaa", list(26, () => 3), ["aaa", "aa", "aa"]),
    build(all, list(26, (i) => i % 11), ["zebra", "fox", "jump", "quick", "vat", "why", "dog"]),
    build("a".repeat(100), list(26, () => 10), list(14, (i) => "a".repeat(i + 2))),
    build("a".repeat(100), list(26, () => 10), list(14, () => "a".repeat(15))),
    build(word(random, 100, 26), list(26, () => random(0, 10)), list(14, () => word(random, 1, 26))),
    build(word(random, 100, 2), list(26, () => random(0, 10)), list(14, () => word(random, 15, 2))),
    build(word(random, 60, 6), list(26, () => random(0, 10)), list(10, () => word(random, random(3, 12), 6))),
  ]
}
