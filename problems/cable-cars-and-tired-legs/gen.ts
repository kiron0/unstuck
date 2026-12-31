function build(tickets: number, energy: number, heights: number[]) {
  return `${heights.length} ${tickets} ${energy}\n${heights.join(" ")}`
}

function list(n: number, height: (i: number) => number) {
  return Array.from({ length: n }, (_, i) => height(i))
}

function small(random: Random) {
  const n = random(1, 10)
  const most = [4, 20, 1000][random(0, 2)]
  return build(random(0, Math.min(n, 4)), random(0, 2 * most), list(n, () => random(0, most)))
}

function large(random: Random) {
  return build(100000 - random(33000, 34000), 100000000000, list(200000, () => random(0, 1000000000)))
}

function edges(random: Random) {
  const n = 200000
  const top = 1000000000
  const most = 1000000000000
  return [
    "1 0 0\n5",
    "2 0 0\n5 5",
    "2 0 0\n5 6",
    "2 1 0\n0 1000000000",
    build(0, most, list(n, (i) => (i % 2) * top)),
    build(n, 0, list(n, (i) => (i % 2) * top)),
    build(99000, most, list(n, (i) => (i % 2) * top)),
    build(0, 0, list(n, (i) => n - i)),
    build(1000, n, list(n, (i) => i)),
    build(500, most, list(n, (i) => (i % 2) * (i * 5000))),
    build(40, 9000, list(1000, () => random(0, 300))),
    build(3, 60000, list(1000, () => random(0, 500))),
  ]
}
