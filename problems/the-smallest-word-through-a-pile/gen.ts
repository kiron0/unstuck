function build(length: number, letter: (i: number) => number) {
  return Array.from({ length }, (_, i) => String.fromCharCode(96 + letter(i))).join("")
}

function small(random: Random) {
  const kinds = [2, 4, 26][random(0, 2)]
  return build(random(1, 9), () => random(1, kinds))
}

function large(random: Random) {
  return build(200000, () => random(1, 26))
}

function edges(random: Random) {
  const n = 200000
  return [
    "a",
    "ba",
    "aa",
    "bab",
    build(n, () => 26),
    build(n, () => 1),
    build(n, (i) => 1 + Math.floor((i * 26) / n)),
    build(n, (i) => 26 - Math.floor((i * 26) / n)),
    build(n, (i) => (i === n - 1 ? 1 : 2)),
    build(n, (i) => 26 - (i % 26)),
    build(n, () => random(1, 2)),
    build(n, (i) => (i < n / 2 ? random(2, 26) : random(1, 3))),
    build(11, () => random(1, 5)),
  ]
}
