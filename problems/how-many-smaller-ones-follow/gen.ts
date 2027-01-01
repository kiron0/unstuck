function build(weights: number[]) {
  return `${weights.length}\n${weights.join(" ")}`
}

function list(length: number, weight: (i: number) => number) {
  return Array.from({ length }, (_, i) => weight(i))
}

function small(random: Random) {
  const top = random(1, 15)
  return build(list(random(1, 14), () => random(1, top)))
}

function large(random: Random) {
  return build(list(200000, () => random(1, 1000000000)))
}

function edges(random: Random) {
  const n = 200000
  const top = 1000000000
  return [
    build([1]),
    build([top, 1]),
    build([1, top]),
    build([7, 7, 7]),
    build([3, 3, 1, 1]),
    build(list(n, () => top)),
    build(list(n, (i) => top - i)),
    build(list(n, (i) => i + 1)),
    build(list(n, (i) => (i % 2 ? 1 : top))),
    build(list(n, () => random(1, 3))),
    build(list(n, (i) => (i < n / 2 ? i * 2 + 2 : (i - n / 2) * 2 + 1))),
    build(list(2000, () => random(1, 800))),
  ]
}
