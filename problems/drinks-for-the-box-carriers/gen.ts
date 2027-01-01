function build(drinks: number, extra: number, boxes: number[], helpers: number[]) {
  return [`${boxes.length} ${helpers.length} ${drinks} ${extra}`, boxes.join(" "), helpers.join(" ")].join("\n")
}

function list(length: number, item: (i: number) => number) {
  return Array.from({ length }, (_, i) => item(i))
}

function small(random: Random) {
  const m = random(1, 6)
  const top = random(2, 15)
  return build(
    random(0, Math.min(m, 3)),
    random(0, 6),
    list(random(1, 6), () => random(0, top + 4)),
    list(m, () => random(0, top)),
  )
}

function large(random: Random) {
  const top = 1000000000
  return build(
    random(20000, 60000),
    random(100000000, 400000000),
    list(100000, () => random(0, top)),
    list(100000, () => random(0, 800000000)),
  )
}

function edges(random: Random) {
  const n = 100000
  const top = 1000000000
  return [
    build(0, 0, [0], [0]),
    build(1, 0, [1], [0]),
    build(1, 3, [7, 6], [6, 4]),
    build(1, 5, [3, 3, 3], [9]),
    build(2, top, [top, top, top], [0, 0, 0]),
    build(n, top, list(n, () => top), list(n, () => 0)),
    build(0, top, list(n, () => top), list(n, () => top - 1)),
    build(n / 2, 1, list(n, (i) => i + 1), list(n, (i) => i)),
    build(n, 1, list(n, (i) => i + 1), list(n, (i) => i)),
    build(n / 2, n / 2, list(n, (i) => i + n / 2), list(n, (i) => i)),
    build(1, 5, [5], list(n, (i) => i % 5)),
    build(3, 10, list(n, () => random(0, 1000)), list(500, () => random(0, 1000))),
  ]
}
