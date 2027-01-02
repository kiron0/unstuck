function build(first: number[], second: number[]) {
  return `${first.length} ${second.length}\n${first.join(" ")}\n${second.join(" ")}`
}

function list(length: number, card: (i: number) => number) {
  return Array.from({ length }, (_, i) => card(i))
}

function small(random: Random) {
  const top = 2 ** random(1, 10)
  return build(list(random(1, 8), () => random(0, top)), list(random(1, 8), () => random(0, top)))
}

function large(random: Random) {
  return build(list(200000, () => random(0, 1000000000)), list(200000, () => random(0, 1000000000)))
}

function edges(random: Random) {
  const n = 200000
  const top = 1000000000
  return [
    build([0], [0]),
    build([1], [1, 1]),
    build([top], [top]),
    build([top, top, top], [top]),
    build([7], [1, 2, 4]),
    build(list(n, () => top), list(n, () => top)),
    build(list(n - 1, () => top), list(n - 1, () => top)),
    build(list(n - 1, () => top), list(n, () => top)),
    build([2 ** 29], list(n, () => random(0, top))),
    build(list(n, (i) => i), list(n - 1, (i) => 2 ** (i % 30) % top)),
    build(list(1500, () => random(0, top)), list(1500, () => random(0, top))),
    build(list(n - 1, () => 2 ** 29 - 1), [2 ** 29]),
  ]
}
