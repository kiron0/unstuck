function list(length: number, item: (i: number) => number) {
  return Array.from({ length }, (_, i) => item(i))
}

function build(k: number, boxes: number[]) {
  return `${boxes.length} ${k}\n${boxes.join(" ")}`
}

function small(random: Random) {
  const n = random(1, 10)
  const most = [2, 10, 1000000000][random(0, 2)]
  return build(random(1, n), list(n, () => random(1, most)))
}

function large(random: Random) {
  return build(random(150000, 199999), list(200000, () => random(1, 1000000000)))
}

function edges(random: Random) {
  const n = 200000
  const top = 1000000000
  return [
    "1 1\n1000000000",
    "3 3\n1 2 3",
    build(n, list(n, () => top)),
    build(n - 1, list(n, () => top)),
    build(n - 1, list(n, (i) => (i === n - 1 ? 1 : top))),
    build(n - 1, list(n, (i) => (i === 0 ? 1 : top))),
    build(n / 2, list(n, (i) => (i < n / 2 ? top : top - 1))),
    build(1, list(n, (i) => i + 1)),
    build(1000, list(n, () => random(1, 2))),
    build(2500, list(3000, (i) => (i % 50 ? random(1, 9) : random(1, top)))),
  ]
}
