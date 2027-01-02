function build(volumes: number[]) {
  return `${volumes.length}\n${volumes.join(" ")}`
}

function list(length: number, volume: (i: number) => number) {
  return Array.from({ length }, (_, i) => volume(i))
}

function small(random: Random) {
  const top = random(1, 60)
  return build(list(random(2, 6), () => random(1, top)))
}

function large(random: Random) {
  return build(list(50000, () => random(1, 1000) * 2 ** random(0, 19)))
}

function edges(random: Random) {
  const n = 50000
  const top = 1000000000
  return [
    build([1, 1]),
    build([1, 3]),
    build([1, top]),
    build([2, 4]),
    build([5, 2, 9]),
    build(list(n, () => 2 ** 29)),
    build([1, ...list(n - 1, () => 2 ** 29)]),
    build([top - 1, ...list(n - 1, () => 2 ** 29)]),
    build(list(n, () => top - 1)),
    build(list(n, (i) => top - i)),
    build(list(n, (i) => i + 1)),
    build(list(n, () => random(1, top))),
    build(list(n, () => 3 * 2 ** random(0, 28))),
  ]
}
