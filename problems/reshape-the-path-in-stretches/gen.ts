function build(now: number[], wanted: number[]) {
  return `${now.length}\n${now.join(" ")}\n${wanted.join(" ")}`
}

function list(length: number, height: (i: number) => number) {
  return Array.from({ length }, (_, i) => height(i))
}

function small(random: Random) {
  const n = random(1, 4)
  const top = random(1, 3)
  return build(list(n, () => random(0, top)), list(n, () => random(0, top)))
}

function large(random: Random) {
  const n = 200000
  return build(list(n, () => random(0, 1000000000)), list(n, () => random(0, 1000000000)))
}

function edges(random: Random) {
  const n = 200000
  const top = 1000000000
  return [
    build([0], [0]),
    build([0], [3]),
    build([3], [0]),
    build([2, 2], [0, 3]),
    build([1, 2, 3], [1, 2, 3]),
    build([0, 3, 0], [3, 0, 3]),
    build(list(n, () => 0), list(n, () => top)),
    build(list(n, () => top), list(n, () => 0)),
    build(list(n, () => 0), list(n, (i) => (i % 2 ? top : 0))),
    build(list(n, (i) => (i % 2 ? top : 0)), list(n, (i) => (i % 2 ? 0 : top))),
    build(list(n, (i) => i), list(n, (i) => n - i)),
    build(list(n, () => random(0, 2)), list(n, () => random(0, 2))),
  ]
}
