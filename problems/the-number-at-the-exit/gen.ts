function list<Item>(length: number, item: (i: number) => Item) {
  return Array.from({ length }, (_, i) => item(i))
}

function mix<Item>(random: Random, items: Item[]) {
  for (let i = items.length - 1; i > 0; i--) {
    const j = random(0, i)
    const item = items[i]
    items[i] = items[j]
    items[j] = item
  }
  return items
}

function build(random: Random, n: number, doors: number[][]) {
  const mixed = mix(random, doors.map(([a, b, flip]) => (random(0, 1) ? [a, b, flip] : [b, a, flip])))
  return [`${n} ${doors.length}`, ...mixed.map((door) => door.join(" "))].join("\n")
}

function maze(random: Random, n: number, extra: number, reach: number, flip: () => number) {
  const doors = list(n - 1, (i) => [i + 2, random(Math.max(1, i + 2 - reach), i + 1), flip()])
  for (let i = 0; i < extra; i++) {
    const a = random(2, n)
    doors.push([a, random(Math.max(1, a - reach), a - 1), flip()])
  }
  return doors
}

function small(random: Random) {
  const n = random(2, 8)
  const most = [7, 31, 127][random(0, 2)]
  return build(random, n, maze(random, n, random(0, 4), random(1, n), () => random(0, most)))
}

function large(random: Random) {
  return build(random, 100000, maze(random, 100000, 100001, 1000, () => random(0, 1000000000)))
}

function edges(random: Random) {
  const n = 100000
  const top = 1000000000
  return [
    "2 1\n1 2 0",
    "2 1\n2 1 1000000000",
    "2 2\n1 2 1000000000\n1 2 1000000000",
    build(random, n, list(n - 1, (i) => [i + 1, i + 2, random(0, top)])),
    build(random, n, maze(random, n, 12, n, () => random(0, top))),
    build(random, n, maze(random, n, 28, 1, () => random(0, top))),
    build(random, n, maze(random, n, 100001, 1, () => 4 * random(0, 250000000))),
    build(random, n, [...list(n - 1, (i) => [i + 1, i + 2, 1]), [n, 1, 0], [n, 1, 1]]),
    build(random, 2, list(200000, () => [1, 2, 536870912 + random(0, 400000000)])),
    build(random, 30, maze(random, 30, 4, 3, () => random(0, 127))),
    build(random, 40, maze(random, 40, 3, 40, () => random(64, 127))),
  ]
}
