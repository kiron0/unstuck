function range(random: Random, most: number) {
  const start = random(-most, most - 1)
  return [start, random(start + 1, most)]
}

function rug(random: Random, most: number) {
  const [x1, x2] = range(random, most)
  const [y1, y2] = range(random, most)
  return [x1, y1, x2, y2]
}

function build(rooms: number[][]) {
  return [rooms.length, ...rooms.map((room) => room.join(" "))].join("\n")
}

function list(length: number, room: (i: number) => number[]) {
  return Array.from({ length }, (_, i) => room(i))
}

function small(random: Random) {
  const most = [2, 5, 12][random(0, 2)]
  return build(list(random(1, 5), () => [...rug(random, most), ...rug(random, most)]))
}

function large(random: Random) {
  return build(list(100000, () => [...rug(random, 10000000), ...rug(random, 10000000)]))
}

function edges(random: Random) {
  const top = 10000000
  return [
    "1\n0 0 1 1 0 0 1 1",
    "1\n0 0 1 1 1 1 2 2",
    `1\n${-top} ${-top} ${top} ${top} ${-top} ${-top} ${top} ${top}`,
    `2\n${-top} ${-top} 0 0 0 0 ${top} ${top}\n0 0 ${top} ${top} ${-top} ${-top} 0 0`,
    `2\n${-top} -1 ${top} 1 -1 ${-top} 1 ${top}\n-1 ${-top} 1 ${top} ${-top} -1 ${top} 1`,
    "4\n0 0 3 3 5 5 9 9\n5 0 9 3 0 5 3 9\n0 5 3 9 5 0 9 3\n5 5 9 9 0 0 3 3",
    "3\n0 0 10 10 3 3 4 4\n3 3 4 4 0 0 10 10\n0 0 10 10 0 3 10 4",
    build(list(1000, () => [...rug(random, 3), ...rug(random, 3)])),
    build(list(1000, () => [...rug(random, 30), ...rug(random, 30)])),
    build(list(100000, (i) => [i, i, i + 1, i + 1, i + 1 + (i % 3), i + 1 + (i % 2), i + 9, i + 7])),
  ]
}
