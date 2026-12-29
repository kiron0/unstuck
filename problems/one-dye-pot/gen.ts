function build(n: number, time: (from: number, to: number) => number) {
  return `${n}\n${Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => (i === j ? 0 : time(i, j))).join(" ")).join("\n")}`
}

function small(random: Random) {
  const most = [3, 20, 1000000][random(0, 2)]
  return build(random(1, 6), () => random(1, most))
}

function large(random: Random) {
  return build(16, () => random(1, 1000000))
}

function edges(random: Random) {
  return [
    build(1, () => 0),
    build(2, (from) => (from ? 1 : 1000000)),
    build(2, (from) => (from ? 1000000 : 1)),
    build(7, () => 1000000),
    build(7, (from, to) => (to === from + 1 ? 1 : 1000000)),
    build(7, (from, to) => (to === from - 1 ? 1 : 1000000)),
    build(7, (from, to) => (from < to ? 1 : 500)),
    build(16, () => 1000000),
    build(16, () => 1),
    build(16, (from, to) => (to === (from + 5) % 16 ? 1 : 999999)),
    build(16, (from, to) => Math.abs(from - to) * (from < to ? 1000 : 999)),
    build(15, () => random(1, 5)),
  ]
}
