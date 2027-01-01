const alphabet = "abcdefghijklmnopqrstuvwxyz"

function text(length: number, letter: (i: number) => number) {
  return Array.from({ length }, (_, i) => alphabet[letter(i)]).join("")
}

function small(random: Random) {
  const kinds = [2, 3, 5, 26][random(0, 3)]
  return text(random(1, 11), () => random(0, kinds - 1))
}

function large(random: Random) {
  return text(200000, () => random(0, 25))
}

function edges(random: Random) {
  const n = 200000
  const back = [...alphabet].reverse().join("")
  return [
    "a",
    "ba",
    "aba",
    "bab",
    alphabet,
    back,
    back + back,
    alphabet + back,
    back + alphabet,
    text(n, () => 0),
    text(n, (i) => 25 - (i % 26)),
    text(n, (i) => i % 26),
    text(n, (i) => 25 - Math.floor((i * 26) / n)),
    text(n, (i) => (i < 26 ? 25 - i : random(20, 25))),
    text(14, () => random(0, 5)),
  ]
}
