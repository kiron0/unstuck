function word(random: Random, length: number, kinds: number) {
  return Array.from({ length }, () => String.fromCharCode(96 + random(1, kinds))).join("")
}

function build(starts: string[], words: string[]) {
  return [`${starts.length} ${words.length}`, ...starts, words.join(" ")].join("\n")
}

function list(length: number, item: (i: number) => string) {
  return Array.from({ length }, (_, i) => item(i))
}

function small(random: Random) {
  const kinds = random(1, 3)
  return build(
    list(random(1, 6), () => word(random, random(1, 5), kinds)),
    list(random(1, 7), () => word(random, random(1, 8), kinds)),
  )
}

function large(random: Random) {
  return build(
    list(100000, () => word(random, random(4, 5), 26)),
    list(70000, () => word(random, random(3, 7), 26)),
  )
}

function edges(random: Random) {
  const long = "a".repeat(499999)
  return [
    build(["a"], ["a"]),
    build(["b"], ["a"]),
    build(["abc"], ["ab", "abc", "abcd", "xabcd"]),
    build(["aaaa", "aaa", "aa"], ["a", "aa", "aaa", "aaaa", "aaaaa"]),
    build(["ab", "ab", "abab"], ["abab", "bab", "babab", "ab"]),
    build([`${long}b`], [`${long}c`]),
    build([`${long}b`], [`${long}b`]),
    build(list(900, (i) => `${"a".repeat(i)}b`), [`${long}z`]),
    build(list(100000, () => word(random, 5, 2)), list(100000, () => word(random, 5, 2))),
    build(list(100000, () => word(random, 5, 26)), list(1000, () => word(random, 500, 26))),
    build(list(700, (i) => `${"a".repeat(i)}b`), list(700, (i) => `${"a".repeat(i)}bc`)),
    build(list(250, () => word(random, random(2, 6), 3)), list(300, () => word(random, random(1, 12), 3))),
  ]
}
