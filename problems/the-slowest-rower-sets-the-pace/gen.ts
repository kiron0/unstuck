function build(k: number, rowers: number[][]) {
  return [`${rowers.length} ${k}`, ...rowers.map((rower) => rower.join(" "))].join("\n")
}

function list(length: number, rower: (i: number) => number[]) {
  return Array.from({ length }, (_, i) => rower(i))
}

function small(random: Random) {
  const n = random(1, 9)
  const top = random(1, 15)
  return build(random(1, n), list(n, () => [random(0, top), random(0, top)]))
}

function large(random: Random) {
  return build(random(1000, 100000), list(200000, () => [random(0, 100000), random(0, 100000)]))
}

function edges(random: Random) {
  const n = 200000
  const top = 100000
  return [
    build(1, [[0, 0]]),
    build(1, [[7, 3]]),
    build(1, [[7, 3], [3, 7], [5, 5]]),
    build(2, [[9, 0], [9, 0], [1, 1]]),
    build(2, [[1, 9], [1, 8], [9, 2], [9, 1]]),
    build(n, list(n, () => [top, top])),
    build(1, list(n, (i) => [i % top, top - (i % top)])),
    build(n / 2, list(n, (i) => [Math.floor(i / 2), top - Math.floor(i / 2)])),
    build(n / 2, list(n, (i) => [top - Math.floor(i / 2), top - Math.floor(i / 2)])),
    build(n - 1, list(n, () => [random(0, top), random(1, 3)])),
    build(100, list(n, () => [random(0, 5), random(0, 5)])),
    build(3, list(12, () => [random(0, 50), random(0, 50)])),
  ]
}
