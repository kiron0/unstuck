function build(blocks: number[]) {
  return `${blocks.length}\n${blocks.join(" ")}`
}

function small(random: Random) {
  const most = [3, 20, 1000000][random(0, 2)]
  return build(Array.from({ length: random(1, 7) }, () => random(1, most)))
}

function large(random: Random) {
  return build(Array.from({ length: 200000 }, () => random(1, 1000000)))
}

function edges(random: Random) {
  const list = (n: number, value: (i: number) => number) => Array.from({ length: n }, (_, i) => value(i))
  return [
    build([1]),
    build([1000000]),
    build([1, 1000000]),
    build([1, 1, 5, 9]),
    build(list(9, (i) => 2 ** i)),
    build(list(9, () => 7)),
    build([1, 1, 2, 3, 5, 8, 13, 21, 34]),
    build(list(200000, () => 1000000)),
    build(list(131072, () => 1)),
    build(list(200000, (i) => 200000 - i)),
    build(list(200000, () => 2 ** random(0, 19))),
  ]
}
