function build(gusts: number[][]) {
  return [gusts.length, ...gusts.map((gust) => gust.join(" "))].join("\n")
}

function list(length: number, gust: (i: number) => number[]) {
  return Array.from({ length }, (_, i) => gust(i))
}

function gust(random: Random, top: number) {
  const x = random(-top, top)
  const y = random(-top, top)
  return x === 0 && y === 0 ? [top, 0] : [x, y]
}

function small(random: Random) {
  const top = random(1, 9)
  return build(list(random(1, 9), () => gust(random, top)))
}

function large(random: Random) {
  return build(list(1000, () => gust(random, 10000)))
}

function edges(random: Random) {
  const top = 10000
  return [
    build([[-1, 0]]),
    build([[1, 0], [-1, 0]]),
    build([[0, 5], [0, -5], [5, 0], [-5, 0]]),
    build([[-4, 0], [3, 0], [-4, 0], [0, -1], [0, 1]]),
    build([[1, 1], [2, 2], [-3, -3], [-1, -1]]),
    build([[2, 1], [-2, 1], [0, -3]]),
    build(list(1000, () => [top, top])),
    build(list(1000, (i) => (i % 2 ? [-top, 0] : [top, 0]))),
    build(list(1000, () => gust(random, 1))),
    build(list(1000, () => gust(random, 3))),
    build(list(1000, (i) => [
      Math.round(top * Math.cos((i * Math.PI) / 500)),
      Math.round(top * Math.sin((i * Math.PI) / 500)),
    ])),
    build(list(999, () => [random(-top, -1), random(-50, 50)])),
  ]
}
