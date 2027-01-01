function build(pictures: number[][], frames: number[][]) {
  return [`${pictures.length} ${frames.length}`, ...[...pictures, ...frames].map((size) => size.join(" "))].join("\n")
}

function list(length: number, size: (i: number) => number[]) {
  return Array.from({ length }, (_, i) => size(i))
}

function small(random: Random) {
  const most = [3, 8, 30][random(0, 2)]
  const more = random(0, 2)
  return build(
    list(random(1, 8), () => [random(1, most), random(1, most)]),
    list(random(1, 8), () => [random(1, most) + more, random(1, most) + more]),
  )
}

function large(random: Random) {
  const top = 1000000000
  return build(
    list(100000, () => [random(1, top), random(1, top)]),
    list(100000, () => [random(1, top), random(1, top)]),
  )
}

function edges(random: Random) {
  const n = 100000
  const top = 1000000000
  return [
    "1 1\n1 1\n1 1",
    "1 1\n2 1\n1 2",
    "2 2\n5 1\n4 5\n6 2\n6 6",
    "2 3\n3 3\n3 3\n3 3\n3 2\n2 3",
    build(list(n, () => [top, top]), list(n, () => [top, top])),
    build(list(n, () => [top, top]), list(n, () => [1, 1])),
    build(list(n, (i) => [i + 1, n - i]), list(n, (i) => [i + 1, n - i])),
    build(list(n, (i) => [i + 1, n - i]), list(n, (i) => [i + 1, n - i - 1 || 1])),
    build(list(n, (i) => [i + 1, i + 1]), list(n, (i) => [n - i, n - i])),
    build(list(n, () => [random(1, 5), random(1, 5)]), list(n, () => [random(1, 5), random(1, 5)])),
    build([[500, 500]], list(n, () => [random(1, 1000), random(1, 1000)])),
    build(list(n, () => [random(1, 1000), random(1, 1000)]), [[500, 500]]),
    build(list(300, () => [random(1, 90), random(1, 90)]), list(300, () => [random(1, 90), random(1, 90)])),
  ]
}
