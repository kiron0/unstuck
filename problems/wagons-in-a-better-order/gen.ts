function train(random: Random, length: number, kinds: number) {
  return Array.from({ length }, () => String.fromCharCode(96 + random(1, kinds))).join("")
}

function build(k: number, word: string) {
  return `${word.length} ${k}\n${word}`
}

function falling(length: number) {
  return Array.from({ length }, (_, i) => String.fromCharCode(122 - Math.floor((i * 26) / length))).join("")
}

function small(random: Random) {
  const word = train(random, random(1, 12), random(1, 8))
  return build(random(0, Math.floor((word.length * word.length) / 3)), word)
}

function large(random: Random) {
  return build(random(200000000, 500000000), train(random, 50000, 26))
}

function edges(random: Random) {
  const n = 50000
  return [
    "1 0\nq",
    "1 10000000000\nq",
    "2 1\nba",
    "2 0\nba",
    build(10000000000, falling(n)),
    build(600000000, falling(n)),
    build(n, falling(n)),
    build(0, train(random, n, 26)),
    build(1000, train(random, n, 26)),
    build(1000000, train(random, n, 26)),
    build(10000000000, "a".repeat(n)),
    build(300000000, train(random, n, 2)),
    build(2000, "z".repeat(1999) + "a"),
    build(300000, train(random, 2000, 26)),
  ]
}
