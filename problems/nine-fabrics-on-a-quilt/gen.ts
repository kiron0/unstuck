function mix<Item>(random: Random, items: Item[]) {
  for (let i = items.length - 1; i > 0; i--) {
    const j = random(0, i)
    const item = items[i]
    items[i] = items[j]
    items[j] = item
  }
  return items
}

function order(random: Random) {
  return mix(random, [0, 1, 2]).flatMap((stripe) => mix(random, [0, 1, 2]).map((i) => 3 * stripe + i))
}

function full(random: Random) {
  const names = mix(random, [1, 2, 3, 4, 5, 6, 7, 8, 9])
  const rows = order(random)
  const columns = order(random)
  return rows.map((row) => columns.map((column) => String(names[(3 * row + Math.floor(row / 3) + column) % 9])))
}

function hide(random: Random, quilt: string[][], percent: number) {
  return quilt.map((row) => row.map((fabric) => (random(1, 100) <= percent ? "." : fabric)))
}

function spoil(random: Random, quilt: string[][]) {
  quilt[random(0, 8)][random(0, 8)] = String(random(1, 9))
  return quilt
}

function few(random: Random, count: number) {
  const quilt = Array.from({ length: 9 }, () => Array.from({ length: 9 }, () => "."))
  for (let i = 0; i < count; i++) quilt[random(0, 8)][random(0, 8)] = String(random(1, 9))
  return quilt
}

function build(quilts: string[][][]) {
  return [quilts.length, ...quilts.flatMap((quilt) => quilt.map((row) => row.join("")))].join("\n")
}

function list(count: number, quilt: (i: number) => string[][]) {
  return Array.from({ length: count }, (_, i) => quilt(i))
}

function any(random: Random) {
  const kind = random(0, 3)
  if (kind === 0) return few(random, random(1, 14))
  const quilt = hide(random, full(random), random(0, 90))
  return kind === 1 ? quilt : spoil(random, quilt)
}

function small(random: Random) {
  return build(list(random(1, 3), () => any(random)))
}

function large(random: Random) {
  return build(list(2000, () => full(random)))
}

function edges(random: Random) {
  const empty = () => few(random, 0)
  return [
    build([empty()]),
    build(list(2000, () => empty())),
    build(list(2000, () => any(random))),
    build(list(2000, () => spoil(random, full(random)))),
    build(list(81, (i) => {
      const quilt = empty()
      quilt[Math.floor(i / 9)][i % 9] = "7"
      quilt[4][4] = "7"
      return quilt
    })),
    build(list(81, (i) => {
      const quilt = empty()
      quilt[Math.floor(i / 9)][i % 9] = "3"
      quilt[8][0] = "3"
      return quilt
    })),
    build(list(300, () => few(random, 9))),
  ]
}
