function build(n: number, place: (i: number) => number) {
  return `${n}\n${Array.from({ length: n }, (_, i) => place(i)).join(" ")}`
}

function small(random: Random) {
  const most = [3, 20, 1000][random(0, 2)]
  return build(random(1, 10), () => random(0, most))
}

function large(random: Random) {
  return build(200000, () => random(0, 1000000000))
}

function edges(random: Random) {
  const n = 200000
  const top = 1000000000
  return [
    "1\n0",
    "1\n1000000000",
    "2\n1000000000 0",
    build(n, () => top),
    build(n, () => 0),
    build(n, (i) => (i % 2) * top),
    build(n, (i) => (i === 5 ? 0 : top)),
    build(n, (i) => top - i * 5000),
    build(n, (i) => i * 5000),
    build(n, () => random(0, 3)),
    build(3000, () => random(0, top)),
    build(3000, () => random(0, 1000)),
  ]
}
