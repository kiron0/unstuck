function build(planks: number[]) {
  return `${planks.length}\n${planks.join(" ")}`
}

function list(length: number, plank: (i: number) => number) {
  return Array.from({ length }, (_, i) => plank(i))
}

function small(random: Random) {
  const top = random(1, 14)
  return build(list(random(1, 8), () => random(1, top)))
}

function large(random: Random) {
  return build(list(100000, (i) => random(1, 9000) * (i + 1)))
}

function edges(random: Random) {
  const n = 100000
  const top = 1000000000
  return [
    build([7]),
    build([9, 1]),
    build([4, 7, 5]),
    build([1, 2, 3, 3]),
    build(list(n, (i) => (i < n - 1 ? top : 1))),
    build(list(n, () => top)),
    build(list(n, (i) => i + 1)),
    build(list(n, (i) => n - i)),
    build(list(n, (i) => top - i)),
    build(list(n, () => random(1, top))),
    build(list(n, () => random(top - 1000, top))),
    build(list(50, () => random(1, 14))),
    build([top, top - 1, 2, 3]),
  ]
}
