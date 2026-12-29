function letters(random: Random, length: number, kinds: number) {
  return Array.from({ length }, () => String.fromCharCode(96 + random(1, kinds))).join("")
}

function trace(random: Random, floor: string[], length: number) {
  let [row, column] = [random(0, floor.length - 1), random(0, floor[0].length - 1)]
  const used = new Set<string>()
  let name = ""
  while (name.length < length) {
    name += floor[row][column]
    used.add(`${row} ${column}`)
    const near = [[row - 1, column], [row + 1, column], [row, column - 1], [row, column + 1]]
    const free = near.filter(([r, c]) => floor[r]?.[c] && !used.has(`${r} ${c}`))
    if (!free.length) break
    ;[row, column] = free[random(0, free.length - 1)]
  }
  return name
}

function build(floor: string[], names: string[]) {
  const list = [...new Set(names)]
  return `${floor.length} ${floor[0].length} ${list.length}\n${floor.join("\n")}\n${list.join("\n")}`
}

function mixed(random: Random, rows: number, columns: number, kinds: number, n: number, longest: number) {
  const floor = Array.from({ length: rows }, () => letters(random, columns, kinds))
  const names = Array.from({ length: n }, () => {
    const name = trace(random, floor, random(1, longest))
    if (random(0, 2)) return name
    return random(0, 1) ? letters(random, random(1, longest), kinds) : (name + name[0]).slice(-longest)
  })
  return build(floor, names)
}

function small(random: Random) {
  return mixed(random, random(1, 4), random(1, 4), random(1, 4), random(1, 8), random(1, 6))
}

function large(random: Random) {
  return mixed(random, 12, 12, 3, 10000, 10)
}

function edges(random: Random) {
  const plain = Array<string>(12).fill("a".repeat(12))
  const check = Array.from({ length: 12 }, (_, i) => (i % 2 ? "ab" : "ba").repeat(6))
  const ends = (start: string) => Array.from({ length: 26 }, (_, i) => start + String.fromCharCode(97 + i))
  return [
    "1 1 1\na\na",
    "1 1 2\na\nb\naa",
    "1 3 3\naba\naba\nab\nbab",
    build(plain, ends("aaaaaaaaa")),
    build(plain, ends("aaaaaaaaa").slice(1)),
    build(check, Array.from({ length: 1000 }, () => letters(random, 10, 2))),
    mixed(random, 12, 12, 2, 10000, 10),
    mixed(random, 12, 12, 26, 10000, 10),
    mixed(random, 1, 12, 3, 2000, 10),
    mixed(random, 5, 5, 5, 60, 7),
    mixed(random, 6, 4, 3, 60, 6),
    build(Array.from({ length: 12 }, () => letters(random, 12, 26)), Array.from({ length: 10000 }, (_, i) => letters(random, 6 + (i % 5), 26))),
  ]
}
