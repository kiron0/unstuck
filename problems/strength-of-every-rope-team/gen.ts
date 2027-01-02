function build(climbers: number[]) {
  return `${climbers.length}\n${climbers.join(" ")}`
}

function list(length: number, climber: (i: number) => number) {
  return Array.from({ length }, (_, i) => climber(i))
}

function small(random: Random) {
  const top = random(1, 3) === 1 ? 1000000000 : random(1, 9)
  return build(list(random(1, 12), () => random(1, top)))
}

function large(random: Random) {
  return build(list(100000, () => random(1, 1000000000)))
}

function edges(random: Random) {
  const n = 100000
  const top = 1000000000
  return [
    build([1]),
    build([top]),
    build([1, 2]),
    build([2, 2, 2]),
    build([1, 3, 1, 3, 1]),
    build(list(n, () => top)),
    build(list(n, () => 1)),
    build(list(n, (i) => i + 1)),
    build(list(n, (i) => top - i)),
    build(list(n, (i) => (i % 2 ? top : 1))),
    build(list(n, (i) => 1 + Math.abs(i - n / 2))),
    build(list(n, () => random(1, 3))),
    build(list(1100, () => random(top - 20, top))),
  ]
}
