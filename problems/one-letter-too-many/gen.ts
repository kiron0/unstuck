function letters(random: Random, n: number, kinds: number) {
  return Array.from({ length: n }, () => String.fromCharCode(96 + random(1, kinds))).join("")
}

function near(random: Random, half: number, kinds: number, extra: number) {
  const start = letters(random, half, kinds)
  let word = start + letters(random, random(0, 1), kinds) + [...start].reverse().join("")
  for (let i = 0; i < extra; i++) {
    const at = random(0, word.length)
    word = word.slice(0, at) + letters(random, 1, kinds) + word.slice(at)
  }
  return word
}

function build(words: string[]) {
  return [words.length, ...words].join("\n")
}

function small(random: Random) {
  return build(
    Array.from({ length: random(1, 6) }, () =>
      random(0, 1) ? letters(random, random(1, 8), random(1, 3)) : near(random, random(1, 4), random(2, 4), random(0, 2)),
    ),
  )
}

function large(random: Random) {
  return build([near(random, 124000, 3, 1), near(random, 124000, 2, 2)])
}

function edges(random: Random) {
  const long = "a".repeat(249998)
  return [
    "1\nz",
    "3\nab\naa\nabc",
    build(["a".repeat(500000)]),
    build([`${long}b${long}`]),
    build([`b${long}${long}`]),
    build([`${long}${long}b`]),
    build([`${"ab".repeat(249999)}`]),
    build(Array.from({ length: 100000 }, () => letters(random, 5, 2))),
    build(Array.from({ length: 300 }, () => near(random, random(3, 60), 2, random(0, 2)))),
    build(["abb", "aab", "abca", "abcba", "ebcbbececabbacecbbcbe", "deeee", "eeeed"]),
  ]
}
