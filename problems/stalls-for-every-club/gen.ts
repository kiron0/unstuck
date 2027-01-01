function build(m: number, k: number, days: number[]) {
  return `${days.length} ${m} ${k}\n${days.join(" ")}`
}

function list(length: number, day: (i: number) => number) {
  return Array.from({ length }, (_, i) => day(i))
}

function small(random: Random) {
  const n = random(1, 14)
  const k = random(1, 4)
  const top = random(1, 20)
  return build(random(1, Math.floor(n / k) + 1), k, list(n, () => random(1, top)))
}

function large(random: Random) {
  return build(random(15000, 30000), random(2, 5), list(200000, () => random(1, 1000000000)))
}

function edges(random: Random) {
  const n = 200000
  const top = 1000000000
  return [
    build(1, 1, [7]),
    build(2, 1, [7]),
    build(1, 2, [1, 9, 1]),
    build(1, 1, [5, 3, 8]),
    build(n, n, list(n, () => 1)),
    build(1, n, list(n, () => top)),
    build(n, 1, list(n, (i) => i + 1)),
    build(1, n, list(n, (i) => i + 1)),
    build(1, n / 2, list(n, (i) => n - i)),
    build(n / 2, 2, list(n, (i) => (i % 2 ? 1 : top))),
    build(1, 2, list(n, (i) => (i % 2 ? 1 : top - i))),
    build(2, n / 2 + 1, list(n, () => 4)),
    build(n / 4, 3, list(n, (i) => (i % 4 ? random(1, 1000) : top))),
    build(70, 9, list(1400, () => random(1, 900))),
  ]
}
