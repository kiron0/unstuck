function build(total: number, acts: number[][]) {
  return [`${acts.length} ${total}`, ...acts.map((act) => act.join(" "))].join("\n")
}

function list(length: number, act: (i: number) => number[]) {
  return Array.from({ length }, (_, i) => act(i))
}

function small(random: Random) {
  const most = [2, 5, 15][random(0, 2)]
  const kinds = random(1, 3)
  const acts = list(random(1, 7), () => [random(1, most), random(1, kinds)])
  const chosen = acts.filter(() => random(0, 2) > 0)
  const total = chosen.reduce((sum, [length]) => sum + length, 0)
  return build(total || random(1, 20), acts)
}

function large(random: Random) {
  const acts = list(15, (i) => [random(1, 15), (i % 3) + 1])
  return build(random(40, 110), acts)
}

function edges(random: Random) {
  return [
    "1 1\n1 1",
    "1 2\n1 1",
    "2 2\n1 1\n1 1",
    "2 2\n1 1\n1 2",
    "1 225\n15 3",
    build(225, list(15, (i) => [15, (i % 3) + 1])),
    build(15, list(15, (i) => [1, (i % 3) + 1])),
    build(15, list(15, (i) => [1, (i % 2) + 1])),
    build(8, list(15, (i) => [1, (i % 3) + 1])),
    build(14, list(15, (i) => [1, i < 7 ? 1 : i < 11 ? 2 : 3])),
    build(150, list(15, () => [10, 2])),
    build(60, list(15, (i) => [i + 1, (i % 3) + 1])),
    build(120, list(15, (i) => [i + 1, ((i * i) % 3) + 1])),
    build(25, list(9, () => [random(1, 6), random(1, 3)])),
  ]
}
