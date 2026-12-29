function build(groups: number[][]) {
  const lines = groups.map((group) => [group.length, ...group.sort((one, other) => one - other)].join(" "))
  return `${groups.length}\n${lines.join("\n")}`
}

function list<Item>(length: number, item: (i: number) => Item) {
  return Array.from({ length }, (_, i) => item(i))
}

function small(random: Random) {
  const most = [9, 40, 1000000000][random(0, 2)]
  return build(list(random(1, 5), () => list(random(1, 5), () => random(1, most))))
}

function large(random: Random) {
  return build(list(50000, () => list(4, () => random(1, 1000000000))))
}

function edges(random: Random) {
  const M = 1000000000
  return [
    "1\n1 5",
    "1\n3 5 5 9",
    `2\n1 1\n1 ${M}`,
    "3\n2 4 4\n1 4\n3 1 4 9",
    build([list(200000, () => random(1, M))]),
    build(list(2, () => list(100000, () => random(1, M)))),
    build(list(50000, () => [random(1, M)])),
    build(list(50000, (i) => list(4, (j) => 4 * i + j + 1))),
    build(list(400, (i) => list(500, (j) => 400 * j + i + 1))),
    build([list(150001, (i) => i + 1), ...list(49999, () => [150001 + random(0, 5)])]),
    build(list(20, () => list(30, () => random(1, 500)))),
    build(list(6, () => list(100, () => random(1, 2000)))),
  ]
}
