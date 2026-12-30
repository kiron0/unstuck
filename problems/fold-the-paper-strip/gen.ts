function text(length: number, letter: (i: number) => number) {
  return Array.from({ length }, (_, i) => String.fromCharCode(97 + letter(i))).join("")
}

function small(random: Random) {
  const kinds = random(1, 3)
  return text(random(1, random(0, 1) ? 8 : 40), () => random(0, kinds - 1))
}

function large(random: Random) {
  return text(500000, (i) => (i % 1000 === 999 ? random(0, 2) : (i >> 3) & 1))
}

function edges(random: Random) {
  const n = 500000
  const word = (length: number): string => (length ? word(length - 1) + String.fromCharCode(96 + length) + word(length - 1) : "")
  return [
    "a",
    "ab",
    "aa",
    text(n, () => 0),
    text(n, (i) => i % 2),
    text(n, (i) => i % 3),
    text(n, (i) => (i === n / 2 ? 1 : 0)),
    text(n, () => random(0, 1)),
    text(n, () => random(0, 25)),
    word(18),
    word(11),
    text(3000, () => 0),
    text(3000, (i) => (random(0, 30) ? i % 2 : 2)),
    text(3000, (i) => (i < 1500 ? i % 7 : (2999 - i) % 7)),
    text(3000, () => random(0, 1)),
  ]
}
