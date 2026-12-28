function build(random: Random, n: number, colours: string) {
  return Array.from({ length: n }, () => colours[random(0, colours.length - 1)]).join("")
}

function small(random: Random) {
  return build(random, random(1, 14), ["a", "ab", "abc", "vwxyz"][random(0, 3)])
}

function large() {
  return "a".repeat(5000)
}

function edges(random: Random) {
  const half = build(random, 2500, "abc")
  const mirrored = [...half].reverse().join("")
  return [
    "a",
    "ab",
    "aa",
    "abc",
    "abba",
    "abca",
    "a".repeat(4999),
    "ab".repeat(2500),
    `${half}${mirrored}`,
    `${half}${mirrored.slice(1)}`,
    `${half}${mirrored.slice(0, 1200)}z${mirrored.slice(1201)}`,
    "abcdefghijklmnopqrstuvwxyz".repeat(192),
    `${"a".repeat(2499)}bc${"a".repeat(2499)}`,
    build(random, 5000, "ab"),
  ]
}
