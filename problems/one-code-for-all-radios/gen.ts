function build(radios: number[]) {
  return `${radios.length}\n${radios.join(" ")}`
}

function list(length: number, radio: (i: number) => number) {
  return Array.from({ length }, (_, i) => radio(i))
}

function small(random: Random) {
  const top = 2 ** random(1, 8) - 1
  return build(list(random(1, 9), () => random(0, top)))
}

function large(random: Random) {
  return build(list(200000, () => random(0, 2 ** 30 - 1)))
}

function edges(random: Random) {
  const n = 200000
  const top = 2 ** 30 - 1
  return [
    build([0]),
    build([top]),
    build([0, top]),
    build([1, 2, 3]),
    build([6, 6, 6]),
    build(list(30, (i) => 2 ** i)),
    build(list(n, () => top)),
    build(list(n, (i) => i)),
    build(list(n, (i) => top - i)),
    build(list(n, (i) => i * 5000)),
    build(list(n, () => 2 ** 29 + random(0, 1))),
    build(list(100, () => random(0, 1000))),
  ]
}
