function beads(random: Random, length: number, colours: string) {
  return Array.from({ length }, () => colours[random(0, colours.length - 1)]).join("")
}

function small(random: Random) {
  const n = random(1, 12)
  const colours = ["ab", "abc", "xyzw"][random(0, 2)]
  return `${beads(random, n, colours)}\n${beads(random, random(1, Math.min(n, 5)), colours)}`
}

function large(random: Random) {
  return `${beads(random, 200000, "abcdefgh")}\n${beads(random, 30000, "abcdefgh")}`
}

function edges() {
  const alphabet = "abcdefghijklmnopqrstuvwxyz"
  return [
    "a\na",
    "a\nb",
    "ab\nba",
    `${"a".repeat(200000)}\n${"a".repeat(100000)}`,
    `${"a".repeat(200000)}\n${"a".repeat(200000)}`,
    `${"a".repeat(200000)}\n${"a".repeat(199999)}b`,
    `${"ab".repeat(100000)}\nab`,
    `${alphabet.repeat(7600)}\n${[...alphabet].reverse().join("").repeat(3800)}`,
  ]
}
