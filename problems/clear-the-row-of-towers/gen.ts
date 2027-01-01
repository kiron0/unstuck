function build(heights: number[]) {
  return `${heights.length}\n${heights.join(" ")}`
}

function list(length: number, height: (i: number) => number) {
  return Array.from({ length }, (_, i) => height(i))
}

function small(random: Random) {
  const n = random(1, 6)
  const top = [8, 8, 8, 6, 4, 3][n - 1]
  return build(list(n, () => random(0, random(1, top))))
}

function large(random: Random) {
  return build(list(5000, () => random(0, 5000)))
}

function edges(random: Random) {
  const n = 5000
  const top = 1000000000
  return [
    build([0]),
    build([5]),
    build([0, 0, 0]),
    build([1, 0, 1, 0]),
    build(list(n, () => top)),
    build(list(n, () => 3)),
    build(list(n, (i) => i)),
    build(list(n, (i) => n - i)),
    build(list(n, (i) => Math.min(i, n - i))),
    build(list(n, (i) => (i % 2 ? top : 0))),
    build(list(n, (i) => (i % 2 ? top : 2))),
    build(list(n, () => random(0, top))),
    build(list(n, () => random(0, 3))),
    build(list(n, (i) => Math.floor(i / 50) + random(0, 2))),
  ]
}
