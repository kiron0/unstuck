function build(random: Random, n: number, letters: number, others: string) {
  return Array.from({ length: n }, () => (random(1, 100) <= letters ? String.fromCharCode(96 + random(1, 26)) : others[random(0, others.length - 1)])).join("")
}

function small(random: Random) {
  return build(random, random(1, 16), random(30, 80), "<>-[]<>")
}

function large(random: Random) {
  return build(random, 200000, 60, "<<>>-[]")
}

function edges(random: Random) {
  const half = 100000
  return [
    "a",
    "-",
    "<>[]-<>",
    "a-",
    "ab<-->x",
    "a".repeat(2 * half),
    "b".repeat(half) + "-".repeat(half),
    "c".repeat(half) + "<".repeat(half),
    "d".repeat(half) + "[]".repeat(half / 2),
    "e".repeat(half) + "[f]g".repeat(half / 4),
    "-".repeat(2 * half),
    build(random, 5000, 60, "<>-[]"),
    build(random, 5000, 50, "<<<>>>-"),
    build(random, 4000, 45, "<>-"),
  ]
}
