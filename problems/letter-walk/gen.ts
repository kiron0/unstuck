function build(word: string, board: string[]) {
  return `${board.length} ${board[0].length}\n${word}\n${board.join("\n")}`
}

function letters(random: Random, length: number, kinds: number) {
  return Array.from({ length }, () => String.fromCharCode(96 + random(1, kinds))).join("")
}

function small(random: Random) {
  const [n, m] = [random(1, 4), random(1, 3)]
  const kinds = random(1, 4)
  return build(letters(random, random(1, 6), kinds), Array.from({ length: n }, () => letters(random, m, kinds)))
}

function large() {
  return build("a".repeat(10), Array(6).fill("aaaaaa"))
}

function edges(random: Random) {
  return [
    "1 1\na\na",
    "1 1\nb\na",
    "1 1\naa\na",
    "1 3\naba\naba",
    "2 2\naaaa\naa\naa",
    build("aaaaaaaaab", Array(6).fill("aaaaaa")),
    build("aaaaaaaaaa", ["aaaaaa"]),
    build("ababababab", ["ababab", "bababa", "ababab", "bababa", "ababab", "bababa"]),
    build("a", Array(6).fill("aaaaaa")),
    build(letters(random, 10, 2), Array.from({ length: 6 }, () => letters(random, 6, 2))),
    build("abcabcd", ["abc", "bca", "cab", "abd"]),
  ]
}
