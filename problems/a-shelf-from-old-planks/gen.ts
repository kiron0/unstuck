function build(shelf: number, planks: number[]) {
  return `${planks.length} ${shelf}\n${planks.join(" ")}`
}

function some(random: Random, n: number, shelf: number, most: number) {
  return build(shelf, Array.from({ length: n }, () => random(1, most)))
}

function small(random: Random) {
  return some(random, random(1, 9), random(1, 20), random(1, 12))
}

function parts() {
  return [1, 1, 1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 2, 2, 3, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 6, 6, 7, 7, 8, 8, 9, 10, 11, 12, 13, 14, 15, 16]
}

function large() {
  return build(40, parts())
}

function edges(random: Random) {
  return [
    "1 1\n1",
    "1 1\n2",
    "2 2\n1 1",
    build(40, Array.from({ length: 40 }, () => 1)),
    build(40, Array.from({ length: 40 }, () => 40)),
    build(40, Array.from({ length: 40 }, (_, i) => 40 - i)),
    build(39, Array.from({ length: 40 }, () => 2)),
    build(40, parts().reverse()),
    some(random, 40, 40, 20),
    some(random, 14, 40, 9),
    some(random, 14, 30, 4),
    some(random, 13, 40, 15),
  ]
}
