function build(people: number[][]) {
  const sorted = [...people].sort((a, b) => a[0] - b[0])
  return `${sorted.length}\n${sorted.map(([second]) => second).join(" ")}\n${sorted.map(([, side]) => side).join(" ")}`
}

function list(length: number, person: (i: number) => number[]) {
  return Array.from({ length }, (_, i) => person(i))
}

function small(random: Random) {
  const top = random(0, 25)
  return build(list(random(1, 12), () => [random(0, top), random(0, 1)]))
}

function large(random: Random) {
  const top = [1000000000, 200000, 250000, 100000][random(0, 3)]
  return build(list(200000, () => [random(0, top), random(0, 1)]))
}

function edges(random: Random) {
  const n = 200000
  const top = 1000000000
  return [
    build([[0, 0]]),
    build([[top, 1]]),
    build([[0, 0], [1, 0], [1, 1]]),
    build([[0, 0], [2, 0], [2, 1]]),
    build([[3, 0], [3, 1]]),
    build([[0, 1], [1, 0], [1, 1], [2, 0]]),
    build(list(n, () => [0, 0])),
    build(list(n, (i) => [0, i % 2])),
    build(list(n, () => [top, random(0, 1)])),
    build(list(n, (i) => [2 * Math.floor(i / 2), i % 2])),
    build(list(n, (i) => [3 * Math.floor(i / 2), i % 2])),
    build(list(400, () => [random(0, 500), random(0, 1)])),
  ]
}
