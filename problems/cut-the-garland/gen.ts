function text(length: number, letter: (i: number) => number) {
  return Array.from({ length }, (_, i) => String.fromCharCode(97 + letter(i))).join("")
}

function small(random: Random) {
  const kinds = random(1, 4)
  return text(random(1, 12), () => random(0, kinds - 1))
}

function large(random: Random) {
  return text(3000, (i) => (random(1, 40) === 1 ? 1 : 0))
}

function edges(random: Random) {
  const n = 3000
  return [
    "a",
    "ab",
    "zz",
    "abcdefghijklmnop",
    "aabbccddeeffgghh",
    text(n, () => 0),
    text(n, (i) => i % 2),
    text(n, (i) => i % 3),
    text(n, () => random(0, 1)),
    text(n, () => random(0, 25)),
    text(n, (i) => (i < n / 2 ? 0 : 1)),
    text(n, (i) => Math.min(i, n - 1 - i) % 26),
    text(n - 1, (i) => (i % 4 < 2 ? 0 : 1)),
  ]
}
