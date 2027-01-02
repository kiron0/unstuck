function shuffle(random: Random, letters: string[]) {
  for (let i = letters.length - 1; i > 0; i--) {
    const other = random(0, i)
    const letter = letters[i]
    letters[i] = letters[other]
    letters[other] = letter
  }
  return letters
}

function build(word: string[], hooks: string[]) {
  return [word.length, word.join(""), ...hooks].join("\n")
}

function possible(random: Random, n: number, kinds: number, extra: number, kind: (i: number) => number) {
  const word = Array.from({ length: n }, (_, i) => "abcdef"[kind(i)])
  const hooks = word.map((own) => [..."abcdef"].filter((letter, i) => letter === own || (i < kinds && random(1, 100) <= extra)).join(""))
  return build(shuffle(random, word), hooks)
}

function small(random: Random) {
  const n = random(1, 7)
  const kinds = random(1, 6)
  const extra = random(0, 60)
  if (random(0, 3)) return possible(random, n, kinds, extra, () => random(0, kinds - 1))
  const word = Array.from({ length: n }, () => "abcdef"[random(0, kinds - 1)])
  return build(word, word.map(() => [..."abcdef"].filter(() => random(0, 1)).join("") || "abc"))
}

function large(random: Random) {
  return possible(random, 100000, 6, 30, () => random(0, 5))
}

function edges(random: Random) {
  const n = 100000
  const all = Array.from({ length: n }, () => "abcdef")
  const word = Array.from({ length: n }, () => "abcdef"[random(0, 5)])
  return [
    "1\na\na",
    "1\na\nb",
    "2\nab\nab\na",
    "3\nabc\nabc\nab\na",
    "6\nfedcba\nabcdef\nabcde\nabcd\nabc\nab\na",
    build(word, all),
    build(word, shuffle(random, [...word])),
    build(word.map(() => "f"), all),
    build([...word.slice(1).map(() => "a"), "b"], all.map((hook, i) => (i < n - 1 ? "ab" : "a"))),
    possible(random, n, 6, 10, () => random(0, 5)),
    possible(random, n, 6, 90, () => random(0, 5)),
    possible(random, n, 2, 50, () => random(0, 1)),
    possible(random, n, 6, 40, (i) => 5 - Math.floor((6 * i) / n)),
  ]
}
