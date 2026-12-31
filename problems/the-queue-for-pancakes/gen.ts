function build(k: number, wishes: number[]) {
  return `${wishes.length} ${k}\n${wishes.join(" ")}`
}

function list(n: number, wish: (i: number) => number) {
  return Array.from({ length: n }, (_, i) => wish(i))
}

function small(random: Random) {
  const n = random(1, 9)
  const most = [2, 6, 40][random(0, 2)]
  return build(random(1, n), list(n, () => random(1, most)))
}

function large(random: Random) {
  return build(random(80000, 120000), list(200000, () => random(1, 1000000000)))
}

function edges(random: Random) {
  const n = 200000
  const top = 1000000000
  return [
    "1 1\n1000000000",
    "2 1\n1 1000000000",
    "2 2\n1000000000 1",
    build(1, list(n, () => top)),
    build(n, list(n, () => top)),
    build(n / 2, list(n, (i) => (i === n / 2 - 1 ? 1 : top))),
    build(n / 2, list(n, (i) => (i === n / 2 - 1 ? top : 1))),
    build(100000, list(n, () => random(1, 12))),
    build(700, list(1000, () => random(1, 2000))),
  ]
}
