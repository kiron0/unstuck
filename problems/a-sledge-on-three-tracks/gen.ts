function build(rocks: number[]) {
  return `${rocks.length}\n${rocks.join(" ")}`
}

function list(length: number, rock: (i: number) => number) {
  return Array.from({ length }, (_, i) => rock(i))
}

function small(random: Random) {
  const least = random(0, 1)
  return build(list(random(1, 9), () => random(least, 3)))
}

function large(random: Random) {
  return build(list(500000, () => random(0, 3)))
}

function edges(random: Random) {
  const n = 500000
  return [
    build([0]),
    build([2]),
    build([1]),
    build([3, 2, 1]),
    build([2, 1, 2, 3]),
    build(list(n, () => 0)),
    build(list(n, () => 2)),
    build(list(n, (i) => (i % 3) + 1)),
    build(list(n, (i) => 3 - (i % 3))),
    build(list(n, (i) => (i % 2) + 1)),
    build(list(n, (i) => (i % 1000 === 0 ? random(1, 3) : 0))),
    build(list(n, () => random(1, 3))),
  ]
}
