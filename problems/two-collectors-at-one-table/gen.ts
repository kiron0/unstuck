function build(mine: number[], theirs: number[]) {
  return `${mine.length}\n${mine.join(" ")}\n${theirs.join(" ")}`
}

function list(length: number, value: (i: number) => number) {
  return Array.from({ length }, (_, i) => value(i))
}

function small(random: Random) {
  const n = random(1, 9)
  const top = random(1, 30)
  return build(list(n, () => random(0, top)), list(n, () => random(0, top)))
}

function large(random: Random) {
  const n = random(199990, 200000)
  return build(list(n, () => random(0, 1000000)), list(n, () => random(0, 1000000)))
}

function edges(random: Random) {
  const n = 200000
  const top = 1000000
  return [
    build([0], [5]),
    build([7], [3]),
    build([5, 4], [1, 9]),
    build([5, 4], [0, 4]),
    build([3, 3, 3], [3, 3, 3]),
    build([0, 0, 0, 0], [1, 2, 3, 4]),
    build([4, 3, 2, 1], [1, 2, 3, 4]),
    build(list(12, () => random(0, 50)), list(12, () => random(0, 50))),
    build(list(n, () => top), list(n, () => 0)),
    build(list(n, () => 0), list(n, () => top)),
    build(list(n, () => top), list(n, () => top)),
    build(list(n, (i) => i), list(n, (i) => n - i)),
    build(list(n - 1, (i) => i), list(n - 1, (i) => i)),
  ]
}
