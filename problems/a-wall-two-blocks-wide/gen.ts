function build(heights: number[]) {
  return [heights.length, ...heights].join("\n")
}

function list(length: number, height: (i: number) => number) {
  return Array.from({ length }, (_, i) => height(i))
}

function small(random: Random) {
  return build(list(random(1, 4), () => random(1, 5)))
}

function large(random: Random) {
  return build(list(100000, () => random(1, 1000000)))
}

function edges(random: Random) {
  const top = 1000000
  return [
    build([1]),
    build([2, 1]),
    build([5, 4, 3, 2, 1]),
    build([15, 16, 17, 18]),
    build([top]),
    build([top, 1]),
    build(list(100000, () => top)),
    build(list(100000, (i) => i + 1)),
    build(list(100000, (i) => top - i)),
    build(list(1000, () => random(1, 50))),
  ]
}
