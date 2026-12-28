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
