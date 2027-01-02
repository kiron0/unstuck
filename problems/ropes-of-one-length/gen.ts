function build(trees: number[][], poles: number[][], k: number) {
  return `${trees.length} ${poles.length} ${k}\n${[...trees, ...poles].map((place) => place.join(" ")).join("\n")}`
}

function list(length: number, place: (i: number) => number[]) {
  return Array.from({ length }, (_, i) => place(i))
}

function small(random: Random) {
  const top = random(1, 12)
  const a = random(1, 6)
  const b = random(1, 6)
  const flat = random(0, 2) === 0
  const place = () => [random(-top, top), flat ? 0 : random(-top, top)]
  return build(list(a, place), list(b, place), random(1, Math.min(a, b)))
}

function large(random: Random) {
  const top = 10000
  const place = () => [random(-top, top), random(-top, top)]
  return build(list(150, place), list(150, place), random(0, 1) ? 150 : random(100, 150))
}

function edges(random: Random) {
  const top = 10000
  const n = 150
  return [
    build([[0, 0]], [[0, 0]], 1),
    build([[-top, -top]], [[top, top]], 1),
    build([[4, 0], [-3, 0]], [[0, 0], [10, 0]], 2),
    build([[4, 0], [-3, 0]], [[0, 0], [10, 0]], 1),
    build([[0, 0], [1, 0], [2, 0]], [[5, 0]], 1),
    build([[5, 5]], [[1, 1], [7, 7], [5, 9]], 1),
    build(list(n, () => [0, 0]), list(n, () => [3, 4]), n),
    build(list(n, (i) => [i, 0]), list(n, (i) => [i + 1, 0]), n),
    build(list(n, (i) => [n - i, 0]), list(n, (i) => [i, 0]), n),
    build(list(n, (i) => [i * 60, 0]), list(n, (i) => [i * 60 + 30, 0]), n),
    build(list(n, () => [random(1, 9), random(1, 9)]), list(n, () => [random(1, 9), random(1, 9)]), n),
    build(list(n, () => [random(-top, 0), 0]), list(n, () => [random(0, top), 0]), 75),
  ]
}
