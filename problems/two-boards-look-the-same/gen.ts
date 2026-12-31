function build(buttons: number[]) {
  return `${buttons.length}\n${buttons.join(" ")}`
}

function row(random: Random, n: number, most: number) {
  return build(Array.from({ length: n }, () => random(0, most)))
}

function small(random: Random) {
  return row(random, random(1, 12), [1, 3, 7, 15][random(0, 3)])
}

function large(random: Random) {
  return row(random, 200000, 1023)
}

function edges(random: Random) {
  const n = 200000
  const list = (button: (i: number) => number) => Array.from({ length: n }, (_, i) => button(i))
  return [
    "1\n0",
    "2\n0 0",
    "2\n1000000000 1000000000",
    build(list(() => 0)),
    build(list(() => 1000000000)),
    build(list((i) => i)),
    build(list((i) => 2 ** (i % 29))),
    row(random, n, 1000000000),
    row(random, 200, 7),
  ]
}
