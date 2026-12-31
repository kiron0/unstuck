type Choice = (spot: number, row: number, size: number) => number

function wall(random: Random, n: number, choice: Choice) {
  const below = [[0, 0]]
  let row = [[0, 0]]
  for (let depth = 0; row.length && below.length < n; depth++) {
    const start = row[0][1]
    const next: number[][] = []
    row.forEach(([picture, old], i) => {
      const spot = 2 * (old - start)
      const sides = choice(old - start, depth, row.length) || (i === row.length - 1 && !next.length ? random(1, 2) : 0)
      for (const side of [0, 1]) {
        if (!((sides >> side) & 1) || below.length >= n) continue
        if (next.length && spot + side - next[0][1] >= 1000000000) continue
        below[picture][side] = below.length
        next.push([below.length, spot + side])
        below.push([0, 0])
      }
    })
    row = next
  }
  const names = below.map((_, i) => i)
  for (let i = names.length - 1; i > 1; i--) {
    const j = random(1, i)
    ;[names[i], names[j]] = [names[j], names[i]]
  }
  const lines = Array<string>(names.length)
  below.forEach((sides, i) => (lines[names[i]] = sides.map((side) => (side ? names[side] + 1 : 0)).join(" ")))
  return [lines.length, ...lines].join("\n")
}

function small(random: Random) {
  return wall(random, random(1, 12), () => random(0, 3))
}

function large(random: Random) {
  return wall(random, 200000, (_, row, size) => (row < 5 || size < 9000 ? random(1, 3) : random(0, 2)))
}

function edges(random: Random) {
  const n = 200000
  return [
    "1\n0 0",
    "2\n0 2\n0 0",
    wall(random, n, () => 3),
    wall(random, n, () => 1),
    wall(random, n, () => 2),
    wall(random, n, () => random(1, 2)),
    wall(random, n, (spot, row) => (row === 0 ? 3 : spot ? 1 : 2)),
    wall(random, n, (spot, row) => (row < 29 ? (row === 0 ? 3 : spot ? 2 : 1) : spot ? 1 : 2)),
    wall(random, 3000, (spot, row) => (row === 0 ? 3 : spot ? 1 : 2)),
    wall(random, 3000, (_, row, size) => (row < 5 || size < 9 ? random(1, 3) : random(0, 2))),
  ]
}
