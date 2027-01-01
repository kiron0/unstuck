function build(n: number, cake: (i: number) => number) {
  return `${n}\n${Array.from({ length: n }, (_, i) => cake(i)).join(" ")}`
}

function small(random: Random) {
  const most = [1, 6, 1000][random(0, 2)]
  return build(random(2, 12), () => random(0, most))
}

function large(random: Random) {
  return build(300000, () => random(0, 1000000000))
}

function edges(random: Random) {
  const n = 300000
  const top = 1000000000
  return [
    "2\n0 0",
    "2\n1000000000 1000000000",
    "3\n0 0 0",
    build(n, () => 0),
    build(n, () => top),
    build(n, (i) => (i === 0 || i === n - 1 ? 200000 : 0)),
    build(n, (i) => (i === 0 || i === n - 1 ? 100000 : 0)),
    build(n, (i) => i),
    build(n, (i) => n - i),
    build(n, () => random(0, 1)),
    build(3000, () => random(0, 2000)),
    build(3000, () => random(0, 20)),
  ]
}
