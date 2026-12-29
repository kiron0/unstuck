function build(length: number, bell: (i: number) => number) {
  return `${length}\n${Array.from({ length }, (_, i) => bell(i)).join(" ")}`
}

function small(random: Random) {
  const most = [3, 10, 100][random(0, 2)]
  return build(random(2, 9), () => random(1, most))
}

function large(random: Random) {
  return build(400, () => random(1, 100))
}

function edges(random: Random) {
  return [
    "2\n100 100",
    "3\n1 1 1",
    build(400, () => 100),
    build(400, () => 1),
    build(400, (i) => (i % 100) + 1),
    build(400, (i) => (i % 2 ? 100 : 1)),
    build(399, (i) => Math.max(1, 100 - Math.floor(i / 4))),
    build(12, () => random(1, 100)),
    build(13, () => random(1, 5)),
    build(13, (i) => i + 1),
    build(13, (i) => 13 - i),
  ]
}
