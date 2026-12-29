function build(n: number, energy: (i: number) => number, right: (i: number) => boolean) {
  const places = Array.from({ length: n }, (_, i) => i)
  return `${n}\n${places.map(energy).join(" ")}\n${places.map((i) => (right(i) ? ">" : "<")).join("")}`
}

function small(random: Random) {
  const most = [1, 3, 9, 1000000000][random(0, 3)]
  return build(random(1, 12), () => random(1, most), () => random(0, 1) > 0)
}

function large(random: Random) {
  return build(200000, () => random(1, 1000000000), () => random(0, 1) > 0)
}

function edges(random: Random) {
  const n = 200000
  const M = 1000000000
  return [
    "1\n5\n<",
    "2\n3 3\n<>",
    "2\n3 3\n><",
    build(n, () => M, (i) => i < n / 2),
    build(n, () => M, (i) => i >= n / 2),
    build(n, (i) => (i === n - 1 ? M : 1), (i) => i < n - 1),
    build(n, (i) => (i ? 1 : M), (i) => !i),
    build(n, () => 7, (i) => i % 2 === 0),
    build(n, () => random(1, 3), () => random(0, 1) > 0),
    build(2500, () => random(1, 20), () => random(0, 1) > 0),
    build(2500, () => random(1, M), (i) => i < 1200),
  ]
}
