function build(ranges: number[]) {
  return `${ranges.length - 1}\n${ranges.join(" ")}`
}

function list(length: number, range: (i: number) => number) {
  return Array.from({ length }, (_, i) => range(i))
}

function small(random: Random) {
  const top = random(1, 4)
  return build(list(random(1, 12) + 1, () => random(0, top)))
}

function large(random: Random) {
  return build(list(200001, () => (random(1, 20) === 1 ? random(10, 400) : random(0, 3))))
}

function edges(random: Random) {
  const n = 200000
  return [
    build([0, 0]),
    build([1, 0]),
    build([0, 3, 0, 0]),
    build([1, 0, 0, 1]),
    build([0, 1, 0, 0, 1, 0]),
    build(list(n + 1, () => 0)),
    build(list(n + 1, () => 1)),
    build(list(n + 1, () => n)),
    build(list(n + 1, (i) => (i === n / 2 ? n / 2 : 0))),
    build(list(n + 1, (i) => (i === n / 2 ? n / 2 - 1 : 0))),
    build(list(n + 1, (i) => (i % 3 === 1 ? 1 : 0))),
    build(list(n + 1, (i) => (i % 2 ? 1 : 0))),
    build(list(n + 1, (i) => (i === n ? n : 1))),
    build(list(1400, () => random(0, 12) >> random(0, 3))),
  ]
}
