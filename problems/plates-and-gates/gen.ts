function build(random: Random, rows: number, cols: number, sign: (i: number) => string) {
  const signs = Array.from({ length: rows * cols }, (_, i) => sign(i))
  const start = random(0, signs.length - 1)
  const exit = (start + random(1, signs.length - 1)) % signs.length
  signs[start] = "S"
  signs[exit] = "X"
  const lines = Array.from({ length: rows }, (_, row) => signs.slice(row * cols, (row + 1) * cols).join(""))
  return `${rows} ${cols}\n${lines.join("\n")}`
}

function pick(random: Random, signs: string) {
  return () => signs[random(0, signs.length - 1)]
}

function small(random: Random) {
  const kinds = ["..#aA", ".##aAbB", ".aaAABb", "#.aAbBcC", "..##"]
  return build(random, random(1, 5), random(2, 5), pick(random, kinds[random(0, 4)]))
}

function large(random: Random) {
  return build(random, 100, 100, pick(random, "...........abcdefABCDEF"))
}

function edges(random: Random) {
  const hall = [..."S" + ".".repeat(99)]
  const rooms = Array.from({ length: 99 }, (_, row) => {
    if (row % 2) return ".".repeat(100)
    const letter = "ABCDEF"[Math.floor(row / 2) % 6]
    return row % 4 ? letter + "#".repeat(99) : "#".repeat(99) + letter
  })
  rooms[1] = "abcdef" + ".".repeat(94)
  rooms[0] = "." + "#".repeat(99)
  rooms[97] = "X" + ".".repeat(99)
  rooms[98] = ".".repeat(100)
  return [
    "1 2\nSX",
    "1 3\nSAX",
    "1 5\nSaaAX",
    "3 3\nabS\nBA#\nX##",
    `100 100\n${hall.join("")}\n${rooms.join("\n")}`,
    build(random, 100, 100, () => "."),
    build(random, 100, 100, pick(random, "....#abcdefABCDEF")),
    build(random, 100, 100, pick(random, "..........................#########aBcDeF")),
    build(random, 1, 100, pick(random, "......abA")),
    build(random, 10, 12, pick(random, "......##aAbB")),
    build(random, 12, 12, pick(random, "....###aaAAAbBB")),
  ]
}
