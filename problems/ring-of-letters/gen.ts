function build(length: number, letter: (i: number) => number) {
  return Array.from({ length }, (_, i) => String.fromCharCode(97 + letter(i))).join("")
}

function small(random: Random) {
  const length = random(1, 12)
  const most = random(0, 2)
  const word = build(length, () => random(0, most))
  return random(0, 2) ? word : word.repeat(random(1, 4))
}

function large(random: Random) {
  return build(200000, () => random(0, 1))
}

function edges(random: Random) {
  const n = 200000
  const block = build(500, () => random(0, 1))
  return [
    "a",
    "z",
    "ba",
    "aaaa",
    "bbab",
    build(n, () => 0),
    build(n, (i) => (i === n - 1 ? 0 : 1)),
    build(n, (i) => (i === n - 1 ? 1 : 0)),
    build(n, (i) => (i === n / 2 ? 1 : 0)),
    build(n, (i) => (i % 2 ? 0 : 1)),
    build(n, (i) => 25 - (i % 26)),
    block.repeat(400),
    build(1400, (i) => (i % 70 === 69 ? 1 : 0)),
    build(1400, () => random(0, 1)),
  ]
}
