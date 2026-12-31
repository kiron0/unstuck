function letters(random: Random, length: number, kinds: number) {
  return Array.from({ length }, () => String.fromCharCode(96 + random(1, kinds))).join("")
}

function build(k: number, beads: string) {
  return `${beads.length} ${k}\n${beads}`
}

function ruler(levels: number, base: string): string {
  let beads = base
  for (let i = 1; i <= levels; i++) beads = beads + String.fromCharCode(96 + i + 1) + beads
  return beads
}

function small(random: Random) {
  const beads = letters(random, random(1, 16), random(1, 5))
  return build(Math.min(beads.length, random(1, 4)), beads)
}

function large(random: Random) {
  return build(random(3, 9), letters(random, 200000, 26))
}

function edges(random: Random) {
  const n = 200000
  return [
    "1 1\nz",
    "2 2\nab",
    build(1, letters(random, n, 26)),
    build(n, "a".repeat(n)),
    build(n, "a".repeat(n - 1) + "b"),
    build(2, "ab".repeat(n / 2)),
    build(100000, "ab".repeat(n / 2)),
    build(3000, ruler(16, "aa")),
    build(2, ruler(16, "a")),
    build(7700, letters(random, n, 26)),
    build(4, letters(random, 1200, 20)),
    build(60, letters(random, 1200, 14)),
    build(400, "abcdefghijklmnopqrstuvwxyz".split("").map((bead, i) => (bead + "z").repeat(150 * i + 1)).join("").slice(0, n)),
  ]
}
