function build(size: number, sacks: number[]) {
  return `${sacks.length} ${size}\n${sacks.join(" ")}`
}

function list(length: number, apples: (i: number) => number) {
  return Array.from({ length }, (_, i) => apples(i))
}

function small(random: Random) {
  const most = [4, 12, 1000][random(0, 2)]
  return build(random(1, most), list(random(1, 9), () => random(1, most)))
}

function large(random: Random) {
  return build(random(100000, 1000000), list(200000, () => random(1, 1000000000)))
}

function edges(random: Random) {
  const n = 200000
  const top = 1000000000
  return [
    "1 1\n1",
    "1 7\n5",
    "1 7\n14",
    "2 5\n1 2",
    "2 5\n5 2",
    "2 5\n2 5",
    build(1, list(n, () => random(1, top))),
    build(top, list(n, () => top)),
    build(top, list(n, () => 1)),
    build(top, list(n, () => random(1, top))),
    build(top - 1, list(n, () => top)),
    build(150000, list(n, () => 1)),
    build(2, list(n - 1, () => 1)),
    build(3, list(n, (i) => (i === 77777 ? 4 : 3))),
    build(1000, list(1900, () => random(1, top))),
  ]
}
