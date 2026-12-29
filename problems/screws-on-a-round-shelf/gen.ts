function build(boxes: number[], turn: number, wishes: number[]) {
  const row = [...boxes.slice(turn), ...boxes.slice(0, turn)]
  return `${boxes.length} ${wishes.length}\n${row.join(" ")}\n${wishes.join(" ")}`
}

function some(random: Random, n: number, q: number, most: number, turn: number) {
  const set = new Set<number>()
  while (set.size < n) set.add(random(1, most))
  const boxes = [...set].sort((one, other) => one - other)
  const wishes = Array.from({ length: q }, () => (random(1, 3) === 1 ? boxes[random(0, n - 1)] : random(1, most)))
  return build(boxes, turn, wishes)
}

function small(random: Random) {
  const n = random(1, 8)
  return some(random, n, random(1, 8), random(n, 20), random(0, n - 1))
}

function large(random: Random) {
  return some(random, 100000, 100000, 1000000000, random(1, 99999))
}

function edges(random: Random) {
  const row = Array.from({ length: 100000 }, (_, i) => i + 1)
  return [
    "1 3\n5\n4 5 6",
    "2 3\n1 2\n1 2 3",
    "2 3\n2 1\n1 2 3",
    "3 4\n2 3 1\n1 2 3 4",
    "3 4\n3 1 2\n1 2 3 4",
    "1 1\n1000000000\n1000000000",
    build(row, 0, row),
    build(row, 1, row),
    build(row, 99999, row),
    some(random, 100000, 100000, 200000, 50000),
    some(random, 4000, 4000, 10000, 0),
    some(random, 4000, 4000, 1000000000, random(1, 3999)),
    some(random, 4001, 4000, 5000, 4000),
  ]
}
