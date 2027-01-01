function build(door: number, heights: number[]) {
  return `${heights.length} ${door}\n${heights.join(" ")}`
}

function list(length: number, height: (i: number) => number) {
  return Array.from({ length }, (_, i) => height(i))
}

function small(random: Random) {
  const n = random(1, 12)
  const top = random(1, 15)
  return build(random(1, n), list(n, () => random(1, top)))
}

function large(random: Random) {
  return build(random(50000, 150000), list(200000, () => random(1, 1000000)))
}

function edges(random: Random) {
  const n = 200000
  const top = 1000000
  return [
    build(1, [9]),
    build(2, [1, 5, 5]),
    build(1, [5, 5, 1]),
    build(3, [4, 4, 1, 4, 4]),
    build(n / 2, list(n, () => top)),
    build(1, list(n, () => 1)),
    build(1, list(n, (i) => i + 1)),
    build(n, list(n, (i) => i + 1)),
    build(n, list(n, (i) => n - i)),
    build(n / 2, list(n, (i) => n - Math.abs(i - n / 2))),
    build(n / 2, list(n, (i) => 1 + Math.abs(i - n / 2))),
    build(n / 2, list(n, () => random(999000, top))),
    build(700, list(1400, (i) => 1500 - Math.abs(i - 700) + random(0, 40))),
  ]
}
