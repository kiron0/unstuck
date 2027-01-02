function build(k: number, length: number, letter: (i: number) => number) {
  return `${k}\n${Array.from({ length }, (_, i) => String.fromCharCode(97 + letter(i))).join("")}`
}

function small(random: Random) {
  const k = random(1, 5)
  return build(k, random(1, 14), () => random(0, k - 1))
}

function large(random: Random) {
  return build(15, 100000, () => random(0, 14))
}

function edges(random: Random) {
  const n = 100000
  const wild = Array.from({ length: 15 }, () => random(0, 14))
  return [
    "1\na",
    "1\naaaa",
    "2\naab",
    "3\nabcabc",
    "4\ndd",
    build(15, 1, () => 14),
    build(15, n, () => 7),
    build(15, n, (i) => i % 15),
    build(15, n, (i) => (i % 2 ? 0 : 1 + ((i >> 1) % 14))),
    build(15, n, (i) => (i % 2 ? 14 : 0)),
    build(15, n, (i) => wild[i % 15]),
    build(15, n, (i) => (i * i) % 15),
    build(6, 1500, () => random(0, 5)),
    build(6, 300, () => Math.min(random(0, 5), random(0, 5))),
  ]
}
