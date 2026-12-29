function build(boats: number[][]) {
  return `${boats.length}\n${boats.map((boat) => boat.join(" ")).join("\n")}`
}

function scatter(random: Random, n: number, x: number, y: number) {
  return build(Array.from({ length: n }, () => [random(-x, x), random(-y, y)]))
}

function small(random: Random) {
  const [x, y] = [
    [3, 60],
    [60, 60],
    [1000, 5],
    [10000000, 10000000],
  ][random(0, 3)]
  return scatter(random, random(2, 12), x, y)
}

function large(random: Random) {
  return scatter(random, 100000, 10000000, 10000000)
}

function edges(random: Random) {
  const M = 10000000
  const list = (n: number, boat: (i: number) => number[]) => Array.from({ length: n }, (_, i) => boat(i))
  return [
    build([[0, 0], [0, 0]]),
    build([[-M, -M], [M, M]]),
    build([[0, 0], [100, 1], [1, 2]]),
    build(list(100000, (i) => [7, 3 * i])),
    build(list(100000, (i) => [3 * i, 7])),
    build(list(99856, (i) => [20 * (i % 316), 20 * Math.floor(i / 316)])),
    build(list(100000, (i) => [(i % 2 ? 1 : -1) * 150000, 100 * i])),
    build(list(100000, (i) => [60 * i, (i * 7919) % 100003])),
    scatter(random, 100000, 1000, 1000),
    scatter(random, 1500, M, M),
    scatter(random, 1500, 20, M),
  ]
}
