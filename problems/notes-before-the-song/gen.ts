function text(random: Random, length: number, kinds: number) {
  return Array.from({ length }, () => "abcdefg"[random(0, kinds - 1)]).join("")
}

function mirrored(random: Random, half: number, kinds: number, rest: number) {
  const front = text(random, half, kinds)
  return front + [...front].reverse().join("").slice(random(0, 1)) + text(random, rest, kinds)
}

function small(random: Random) {
  return random(0, 1) ? text(random, random(1, 12), random(1, 3)) : mirrored(random, random(1, 6), random(1, 3), random(0, 4))
}

function large(random: Random) {
  return mirrored(random, 70000, 2, 60000)
}

function edges(random: Random) {
  const n = 200000
  return [
    "g",
    "ab",
    "aa",
    "a".repeat(n),
    `${"a".repeat(n - 1)}b`,
    `b${"a".repeat(n - 1)}`,
    `${"a".repeat(n / 2 - 1)}b${"a".repeat(n / 2)}`,
    "aab".repeat(66666),
    "abcdefg".repeat(28571),
    mirrored(random, n / 2, 7, 0),
    "aaba".repeat(300),
    mirrored(random, 500, 2, 300),
    `${"a".repeat(700)}b${"a".repeat(900)}`,
  ]
}
