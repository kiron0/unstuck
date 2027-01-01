function build(n: number, dough: (i: number) => number[]) {
  return [n, ...Array.from({ length: n }, (_, i) => dough(i).join(" "))].join("\n")
}

function small(random: Random) {
  const long = [3, 10, 40][random(0, 2)]
  const wait = [3, 15, 60][random(0, 2)]
  return build(random(1, 6), () => [random(1, long), random(1, wait)])
}

function large(random: Random) {
  return build(200000, () => [random(1, 10000), random(1, 1000000000)])
}

function edges(random: Random) {
  const n = 200000
  const top = 1000000000
  return [
    "1\n1 1",
    "1\n1000000000 1000000000",
    "2\n10 1\n1 5",
    "2\n1 5\n10 1",
    build(n, () => [top, top]),
    build(n, () => [1, top]),
    build(n, () => [top, 1]),
    build(n, (i) => [1, i + 1]),
    build(n, (i) => [i + 1, n - i]),
    build(n, () => [random(1, top), random(1, top)]),
    build(n, (i) => [1, i === n - 1 ? top : 1]),
    build(8, () => [random(1, 20), random(1, 60)]),
    build(8, () => [random(1, 5), random(1, 30)]),
  ]
}
