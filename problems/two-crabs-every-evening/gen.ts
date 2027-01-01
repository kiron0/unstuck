function build(n: number, strength: (i: number) => number) {
  return `${n}\n${Array.from({ length: n }, (_, i) => strength(i)).join(" ")}`
}

function small(random: Random) {
  const most = [3, 10, 1000][random(0, 2)]
  return build(random(1, 12), () => random(1, most))
}

function large(random: Random) {
  return build(200000, () => random(1, 1000000000))
}

function edges(random: Random) {
  const n = 200000
  const top = 1000000000
  return [
    "1\n1000000000",
    "2\n4 4",
    "2\n1 1000000000",
    build(n, () => top),
    build(n - 1, () => top),
    build(n, (i) => i + 1),
    build(n, (i) => n - i),
    build(n, (i) => (i === 700 ? top : 1)),
    build(n, () => random(1, 2)),
    build(n, () => random(top - 1000, top)),
    build(2000, () => random(1, 3000)),
    build(2000, () => random(1, top)),
  ]
}
