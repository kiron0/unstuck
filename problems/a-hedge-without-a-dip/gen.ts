function build(heights: number[]) {
  return `${heights.length}\n${heights.join(" ")}`
}

function list(length: number, height: (i: number) => number) {
  return Array.from({ length }, (_, i) => height(i))
}

function small(random: Random) {
  const top = random(1, 4)
  return build(list(random(1, 6), () => random(1, top)))
}

function large(random: Random) {
  return build(list(200000, () => random(1, 1000000000)))
}

function edges(random: Random) {
  const n = 200000
  const top = 1000000000
  return [
    build([1]),
    build([4, 1, 4]),
    build([4, 5, 1]),
    build([1, 3, 3, 1, 2]),
    build([2, 1, 2, 1, 2]),
    build(list(n, () => top)),
    build(list(n, (i) => i + 1)),
    build(list(n, (i) => n - i)),
    build(list(n, (i) => Math.abs(i - n / 2) + 1)),
    build(list(n, (i) => n - Math.abs(i - n / 2))),
    build(list(n, (i) => (i % 2 ? top : 1))),
    build(list(n, () => random(top - 5, top))),
    build(list(n, (i) => (i === n / 3 - (n / 3) % 1 ? 1 : random(1, 1000)))),
  ]
}
