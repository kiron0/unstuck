function letters(random: Random, length: number, kinds: number) {
  return Array.from({ length }, () => String.fromCharCode(96 + random(1, kinds))).join("")
}

function build(text: string) {
  return `${text.length}\n${text}`
}

function mirror(random: Random, pieces: number, size: number, kinds: number, middle: string) {
  const parts = Array.from({ length: pieces }, () => letters(random, random(1, size), kinds))
  return [...parts, middle, ...parts.reverse()].join("")
}

function small(random: Random) {
  if (random(1, 4) === 1) return build(letters(random, random(1, 12), 2))
  return build(mirror(random, random(1, 4), 3, random(1, 3), letters(random, random(0, 2), 3)))
}

function large(random: Random) {
  return build(mirror(random, 1950, 100, 26, letters(random, 100, 26)))
}

function edges(random: Random) {
  const n = 200000
  const half = letters(random, n / 2, 26)
  return [
    "1\nz",
    "2\nab",
    "2\naa",
    build("a".repeat(n)),
    build("a".repeat(n - 1)),
    build("a".repeat(n - 1) + "b"),
    build("a".repeat(n / 2 - 1) + "b" + "a".repeat(n / 2)),
    build(half + half),
    build(half.slice(1) + "z" + half.slice(1)),
    build(letters(random, n, 2)),
    build("ab".repeat(n / 2)),
    build("abc".repeat(33333) + "a" + "abc".repeat(33333)),
    build(mirror(random, 49000, 3, 2, "")),
    build(mirror(random, 5, 2, 2, "ab")),
  ]
}
