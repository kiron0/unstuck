function build(n: number, s: number, value: (box: number, i: number) => number) {
  const boxes = Array.from({ length: 4 }, (_, box) => Array.from({ length: n }, (_, i) => value(box, i)))
  return [[n, s], ...boxes].map((line) => line.join(" ")).join("\n")
}

function small(random: Random) {
  const top = random(1, 12)
  return build(random(1, 5), random(-top, top), () => random(-top, top))
}

function large(random: Random) {
  const top = 1000000000
  return build(1000, random(-1000, 1000), () => random(-top, top))
}

function edges(random: Random) {
  const n = 1000
  const top = 1000000000
  return [
    build(1, 0, () => 0),
    build(1, top, (box) => (box % 2 ? top : 0)),
    build(1, 1, () => 0),
    build(2, 0, (box, i) => (i ? 1 : -1)),
    build(n, 0, () => 0),
    build(n, 4, () => 1),
    build(n, top, () => top),
    build(n, -top, (box) => (box ? 0 : -top)),
    build(n, 1998, (_, i) => i),
    build(n, 0, (box, i) => (box % 2 ? -i : i)),
    build(n, 7, () => random(-20, 20)),
    build(n, 0, (box, i) => (box === 0 ? i * 1000000 - 500000000 : random(-500000, 500000))),
    build(18, 3, () => random(-9, 9)),
  ]
}
