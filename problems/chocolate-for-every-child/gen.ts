function build(n: number, m: number, box: (i: number) => number) {
  return `${n} ${m}\n${Array.from({ length: n }, (_, i) => box(i)).join(" ")}`
}

function small(random: Random) {
  const most = [5, 30, 1000][random(0, 2)]
  return build(random(1, 9), random(1, 12), () => random(1, most))
}

function large(random: Random) {
  return build(2000, 1000, () => random(1, 1000000000))
}

function edges(random: Random) {
  const top = 1000000000
  return [
    "1 1\n1000000000",
    "1 1000\n999999999",
    "1 1000\n1000000000",
    build(2000, 1000, () => top),
    build(2000, 1, () => random(1, top)),
    build(2000, 997, () => 1),
    build(2000, 1000, () => 999999999),
    build(999, 1000, () => 1),
    build(2000, 1000, () => 2 * random(1, top / 2 - 1) + (random(1, 400) === 1 ? 1 : 0)),
    build(2000, 3, () => random(1, 10)),
    build(16, 50, () => random(1, 200)),
    build(16, 1000, () => random(1, top)),
  ]
}
