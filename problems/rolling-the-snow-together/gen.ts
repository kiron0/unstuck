function build(n: number, value: (i: number) => number) {
  return `${n}\n${Array.from({ length: n }, (_, i) => value(i)).join(" ")}`
}

function small(random: Random) {
  const most = [2, 10, 1000][random(0, 2)]
  const shift = random(-1, 1) * Math.floor(most / 2)
  return build(random(2, 9), () => random(-most, most) + shift)
}

function large(random: Random) {
  return build(200000, () => random(-1000000000, 1000000000))
}

function edges(random: Random) {
  const n = 200000
  const top = 1000000000
  return [
    "2\n0 0",
    "2\n-1000000000 -1000000000",
    "3\n1000000000 -1000000000 1000000000",
    build(n, () => top),
    build(n, () => -top),
    build(n, (i) => (i % 2 ? -top : top)),
    build(n, (i) => (i < n / 2 ? top : -top)),
    build(n, (i) => (i < n / 2 ? -top : top)),
    build(n, (i) => (i === 0 ? top : random(-10, 0))),
    build(n, () => random(-1, 1)),
    build(14, () => random(-top, top)),
    build(14, () => random(-5, 5)),
  ]
}
