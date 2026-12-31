function build(x: number, y: number, bands: number[][]) {
  return [`${bands.length} ${x} ${y}`, ...bands.map((band) => band.join(" "))].join("\n")
}

function list(n: number, band: (i: number) => number[]) {
  return Array.from({ length: n }, (_, i) => band(i))
}

function small(random: Random) {
  const n = random(1, 9)
  const x = random(0, n)
  const most = [3, 20, 1000000000][random(0, 2)]
  return build(x, random(0, n - x), list(n, () => [random(1, most), random(1, most), random(1, most)]))
}

function large(random: Random) {
  const top = 1000000000
  return build(33000, 34000, list(100000, () => [random(1, top), random(1, top), random(1, top)]))
}

function edges(random: Random) {
  const n = 100000
  const top = 1000000000
  const any = (most: number) => () => [random(1, most), random(1, most), random(1, most)]
  return [
    "1 1 0\n1 1000000000 1000000000",
    "1 0 1\n1000000000 1 1000000000",
    "1 0 0\n1 1 1000000000",
    build(n, 0, list(n, any(top))),
    build(0, n, list(n, any(top))),
    build(0, 0, list(n, any(top))),
    build(n / 2, n / 2, list(n, any(top))),
    build(1, 1, list(n, any(10))),
    build(n / 2, n / 4, list(n, () => [1, 1, top])),
    build(n / 4, n / 4, list(n, () => [top, top, top])),
    build(30000, 30000, list(n, (i) => [i + 1, n - i, n / 2])),
    build(20, 25, list(70, any(100))),
    build(10, 5, list(70, any(top))),
  ]
}
