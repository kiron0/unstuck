function build(n: number, height: (i: number) => number) {
  return `${n}\n${Array.from({ length: n }, (_, i) => height(i)).join(" ")}`
}

function small(random: Random) {
  const n = random(1, 12)
  const most = [3, 8, 30][random(0, 2)]
  if (random(0, 2) === 0) return build(n, () => random(1, most))
  const from = random(0, n)
  const to = random(from, n)
  const shift = random(0, 6)
  return build(n, (i) => (i < from ? 1 + i : i < to ? random(1, most) : 1 + Math.max(0, i - shift) + random(0, 1)))
}

function large(random: Random) {
  return build(200000, (i) => (i < 90000 ? 3 * i + random(1, 3) : i < 110000 ? random(1, 1000000) : 2 * (i - 60000) + random(1, 2)))
}

function edges(random: Random) {
  const n = 200000
  const top = 1000000000
  return [
    "1\n5",
    "2\n2 1",
    "2\n1 1",
    "3\n2 2 1",
    build(n, () => top),
    build(n, (i) => i + 1),
    build(n, (i) => n - i),
    build(n, (i) => (i === 0 ? top : i)),
    build(n, (i) => (i === n - 1 ? 1 : i + 2)),
    build(n, (i) => (i % (n / 2)) + 1),
    build(n, (i) => (i < n / 2 ? i + 1 + n : i + 1)),
    build(n, () => random(1, top)),
    build(150, (i) => (i < 60 ? 2 * i + 1 : i < 80 ? random(1, 200) : i - 40)),
  ]
}
