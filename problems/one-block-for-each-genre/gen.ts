function build(songs: number[]) {
  return `${songs.length}\n${songs.join(" ")}`
}

function list(length: number, genre: (i: number) => number) {
  return Array.from({ length }, (_, i) => genre(i))
}

function small(random: Random) {
  const kinds = random(1, 5)
  const shift = random(0, 5)
  return build(list(random(1, 12), () => shift + random(1, kinds)))
}

function large(random: Random) {
  const kinds = random(3, 10)
  return build(list(1000, () => random(1, kinds)))
}

function edges(random: Random) {
  const n = 1000
  return [
    build([1]),
    build([10]),
    build([10, 10]),
    build([1, 2, 1]),
    build([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]),
    build([10, 9, 10, 9, 10, 9, 10, 9]),
    build(list(n, () => 1)),
    build(list(n, () => 10)),
    build(list(n, (i) => (i % 10) + 1)),
    build(list(n, (i) => Math.floor(i / 100) + 1)),
    build(list(n, (i) => (i % 2 ? 1 : 10))),
    build(list(14, () => random(7, 10))),
  ]
}
