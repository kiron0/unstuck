function build(tiles: number[]) {
  return `${tiles.length}\n${tiles.join(" ")}`
}

function list(length: number, tile: (i: number) => number) {
  return Array.from({ length }, (_, i) => tile(i))
}

function small(random: Random) {
  const kinds = random(1, 4)
  return build(list(random(1, 11), () => random(1, kinds)))
}

function large(random: Random) {
  return build(list(100, () => random(1, 3)))
}

function edges(random: Random) {
  return [
    "1\n100",
    build(list(100, () => 7)),
    build(list(100, (i) => i + 1)),
    build(list(100, (i) => (i % 2) + 1)),
    build(list(100, (i) => (i % 3) + 1)),
    build(list(100, () => random(1, 2))),
    build(list(100, () => random(1, 10))),
    build(list(100, (i) => Math.min(i, 99 - i) + 1)),
    build(list(100, (i) => (i % 2 ? 1 : i / 2 + 2))),
    build(list(14, () => random(1, 3))),
    build(list(14, (i) => (i % 2) + 1)),
  ]
}
