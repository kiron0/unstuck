function build(rows: number, columns: number, door: number, charger: number, tables: number[]) {
  const room = Array<string>(rows * columns).fill(".")
  for (const table of tables) room[table] = "#"
  room[door] = "D"
  room[charger] = "P"
  const lines = Array.from({ length: rows }, (_, r) => room.slice(r * columns, (r + 1) * columns).join(""))
  return `${rows} ${columns}\n${lines.join("\n")}`
}

function mixed(random: Random, rows: number, columns: number, tables: number) {
  const count = rows * columns
  const door = random(0, count - 1)
  let charger = random(0, count - 2)
  if (charger >= door) charger++
  return build(rows, columns, door, charger, Array.from({ length: tables }, () => random(0, count - 1)))
}

function small(random: Random) {
  const rows = random(1, 4)
  return mixed(random, rows, random(rows === 1 ? 2 : 1, 4), random(0, 3))
}

function large() {
  return build(6, 6, 0, 1, [])
}

function edges(random: Random) {
  return [
    "1 2\nDP",
    "2 1\nP\nD",
    "1 3\nD#P",
    "1 3\n.DP",
    build(6, 6, 0, 35, []),
    build(6, 6, 0, 5, []),
    build(6, 6, 14, 15, []),
    build(6, 6, 14, 20, []),
    build(6, 6, 14, 35, []),
    build(6, 6, 14, 0, []),
    build(6, 6, 0, 35, [7]),
    build(6, 6, 0, 30, [14, 15]),
    build(5, 5, 0, 24, []),
    build(5, 5, 12, 0, []),
    build(4, 6, 0, 5, []),
    mixed(random, 5, 5, 1),
    mixed(random, 6, 4, 2),
  ]
}
