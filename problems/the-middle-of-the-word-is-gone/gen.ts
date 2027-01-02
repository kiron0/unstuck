function build(words: string[], pieces: string[][]) {
  return [`${words.length} ${pieces.length}`, ...words, ...pieces.map((piece) => piece.join(" "))].join("\n")
}

function word(random: Random, longest: number, kinds: number) {
  return Array.from({ length: random(1, longest) }, () => String.fromCharCode(96 + random(1, kinds))).join("")
}

function pieceOf(random: Random, text: string) {
  return [text.slice(0, random(1, text.length)), text.slice(random(0, text.length - 1))]
}

function pieces(random: Random, words: string[], length: number, longest: number, kinds: number) {
  return Array.from({ length }, () =>
    random(0, 3) ? pieceOf(random, words[random(0, words.length - 1)]) : [word(random, longest, kinds), word(random, longest, kinds)],
  )
}

function mixed(random: Random, n: number, q: number, longest: number, kinds: number) {
  const words = Array.from({ length: n }, () => word(random, longest, kinds))
  return build(words, pieces(random, words, q, longest, kinds))
}

function small(random: Random) {
  return mixed(random, random(1, 12), random(1, 12), random(1, 7), random(1, 4))
}

function large(random: Random) {
  return mixed(random, 10000, 10000, 7, random(3, 26))
}

function edges(random: Random) {
  const n = 10000
  return [
    build(["a"], [["a", "a"]]),
    build(["ab"], [["b", "a"], ["ab", "ab"], ["a", "b"]]),
    build(["ana"], [["an", "na"], ["ana", "a"], ["anan", "na"]]),
    build(["sun", "sun"], [["s", "n"], ["sun", "sun"]]),
    build(["abc", "ac", "abbc"], [["a", "c"], ["ab", "bc"], ["abc", "c"]]),
    build(Array.from({ length: n }, () => "zzzzzzz"), Array.from({ length: n }, (_, i) => ["z".repeat((i % 7) + 1), "zzz"])),
    build(Array.from({ length: n }, () => "q"), Array.from({ length: n }, () => ["q", "qq"])),
    mixed(random, n, n, 7, 1),
    mixed(random, n, n, 7, 2),
    mixed(random, n, n, 2, 26),
    build(Array.from({ length: n }, () => Array.from({ length: 7 }, () => String.fromCharCode(97 + random(0, 25))).join("")), Array.from({ length: n }, () => ["e", "x"])),
    mixed(random, 1500, 2000, 6, 5),
  ]
}
