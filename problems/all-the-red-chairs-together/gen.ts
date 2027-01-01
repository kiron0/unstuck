function build(chairs: number[]) {
  return `${chairs.length}\n${chairs.join(" ")}`
}

function list(length: number, chair: (i: number) => number) {
  return Array.from({ length }, (_, i) => chair(i))
}

function small(random: Random) {
  const chance = random(10, 90)
  return build(list(random(1, 9), () => Number(random(1, 100) <= chance)))
}

function large(random: Random) {
  return build(list(200000, () => random(0, 1)))
}

function edges(random: Random) {
  const n = 200000
  return [
    build([0]),
    build([1]),
    build([1, 0]),
    build([0, 0, 0]),
    build([1, 1, 1]),
    build([1, 0, 1, 0]),
    build([1, 1, 0, 0, 0, 1]),
    build(list(n, () => 1)),
    build(list(n, () => 0)),
    build(list(n, (i) => i % 2)),
    build(list(n, (i) => Number(i < 50000 || i >= 150000))),
    build(list(n, (i) => Number(i < 60000 || i % 1000 === 0))),
    build(list(n, (i) => Number(i === 0 || i === n - 1))),
    build(list(n, () => Number(random(1, 1000) === 1))),
  ]
}
