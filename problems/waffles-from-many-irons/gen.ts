function build(n: number, waffles: number, seconds: (i: number) => number) {
  return `${n} ${waffles}\n${Array.from({ length: n }, (_, i) => seconds(i)).join(" ")}`
}

function small(random: Random) {
  const most = [3, 12, 100][random(0, 2)]
  return build(random(1, 8), random(1, 40), () => random(1, most))
}

function large(random: Random) {
  return build(200000, random(500000000, 1000000000), () => random(1, 1000000))
}

function edges(random: Random) {
  const n = 200000
  const top = 1000000
  const all = 1000000000
  return [
    "1 1\n1",
    "1 1\n1000000",
    `1 ${all}\n${top}`,
    "2 3\n2 4",
    build(n, all, () => top),
    build(n, all, () => 1),
    build(n, 1, () => random(1000, top)),
    build(n, n, () => 7),
    build(n, n + 1, () => 7),
    build(n, all, (i) => (i === n - 1 ? 1 : top)),
    build(n, all, (i) => i + 1),
    build(2, all, (i) => top - i),
    build(2000, 2000, () => random(1, top)),
    build(1000, 1999, () => random(1, 50)),
  ]
}
