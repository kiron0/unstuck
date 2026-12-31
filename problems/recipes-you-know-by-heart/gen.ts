function build(recipes: number[]) {
  return `${recipes.length}\n${recipes.join(" ")}`
}

function list(n: number, times: (i: number) => number) {
  return Array.from({ length: n }, (_, i) => times(i))
}

function small(random: Random) {
  const n = random(1, 12)
  const most = [2, n, 2 * n, 1000000000][random(0, 3)]
  return build(list(n, () => random(0, most)))
}

function large(random: Random) {
  return build(list(200000, () => random(0, 200000)))
}

function edges(random: Random) {
  const n = 200000
  const top = 1000000000
  return [
    "1\n0",
    "1\n1",
    "2\n1 1",
    "2\n2 1000000000",
    build(list(n, () => 0)),
    build(list(n, () => top)),
    build(list(n, () => n)),
    build(list(n, () => n - 1)),
    build(list(n, (i) => i)),
    build(list(n, (i) => (i % 2 ? top : 0))),
    build(list(n, () => random(0, top))),
    build(list(3000, () => random(0, 2500))),
  ]
}
