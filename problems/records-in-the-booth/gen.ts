function build(n: number, k: number, wish: (i: number) => number) {
  return `${n} ${k}\n${Array.from({ length: n }, (_, i) => wish(i)).join(" ")}`
}

function small(random: Random) {
  const most = random(2, 7)
  return build(random(1, 16), random(1, 5), () => random(1, most))
}

function large(random: Random) {
  return build(200000, 1000, () => Math.min(random(1, 3000), random(1, 3000)))
}

function edges(random: Random) {
  const n = 200000
  return [
    "1 1\n1000000000",
    "1 200000\n5",
    "4 1\n2 2 3 2",
    build(n, 1, (i) => (i % 1000 < 998 ? 1 : 2)),
    build(n, 1, () => 7),
    build(n, n, (i) => i + 1),
    build(n, 1000, (i) => (i % 1001) + 1),
    build(n, 100000, (i) => 1000000000 - (i < 100000 ? i : i - (i % 2) * 99999)),
    build(n, 400, (i) => (i < 160000 ? Math.floor(i / 400) + 1 : i)),
    build(2500, 40, () => Math.min(random(1, 100), random(1, 100))),
    build(2500, 300, () => random(1, 400)),
  ]
}
