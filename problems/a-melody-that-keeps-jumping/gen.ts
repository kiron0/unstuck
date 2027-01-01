function build(n: number, note: (i: number) => number) {
  return `${n}\n${Array.from({ length: n }, (_, i) => note(i)).join(" ")}`
}

function small(random: Random) {
  const most = [2, 6, 1000][random(0, 2)]
  return build(random(1, 14), () => random(0, most))
}

function large(random: Random) {
  return build(300000, () => random(0, 1000000000))
}

function edges(random: Random) {
  const n = 300000
  const top = 1000000000
  return [
    "1\n0",
    "2\n0 1000000000",
    "2\n1000000000 0",
    build(n, () => top),
    build(n, (i) => i),
    build(n, (i) => n - i),
    build(n, (i) => (i % 2) * top),
    build(n, (i) => ((i + 1) % 2) * top),
    build(n, (i) => Math.floor(i / 2) % 2),
    build(n, (i) => Math.abs((i % 200) - 100)),
    build(n, () => random(0, 1)),
    build(2500, () => random(0, 4)),
    build(2500, () => random(0, top)),
  ]
}
