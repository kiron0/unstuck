function build(heights: number[]) {
  return `${heights.length}\n${heights.join(" ")}`
}

function list(length: number, height: (i: number) => number) {
  return Array.from({ length }, (_, i) => height(i))
}

function small(random: Random) {
  const drift = random(0, 3)
  const top = random(1, 8)
  return build(list(random(1, 14), (i) => 1 + i * drift + random(0, top)))
}

function large(random: Random) {
  return build(list(200000, (i) => 10 * i + random(1, 60)))
}

function edges(random: Random) {
  const n = 200000
  const top = 1000000000
  return [
    build([5]),
    build([3, 1, 2]),
    build([2, 2, 2]),
    build([1, 2, 3, 4]),
    build(list(n, (i) => i + 1)),
    build(list(n, (i) => n - i)),
    build(list(n, () => top)),
    build(list(n, (i) => (i < n - 1 ? i + 2 : 1))),
    build(list(n, (i) => (i === 0 ? top : i))),
    build(list(n, (i) => (i % 2 ? i : i + 2))),
    build(list(n, () => random(1, top))),
    build(list(n, () => random(1, 2))),
    build(list(1400, (i) => 1 + i * 7 + random(0, 30))),
  ]
}
