function build(n: number, start: (i: number) => number, minutes: (i: number) => number) {
  return [n, ...Array.from({ length: n }, (_, i) => `${start(i)} ${minutes(i)}`)].join("\n")
}

function small(random: Random) {
  const late = [5, 20, 80][random(0, 2)]
  const long = [2, 6, 20][random(0, 2)]
  return build(random(1, 12), () => random(1, late), () => random(1, long))
}

function large(random: Random) {
  return build(200000, () => random(1, 1000000000), () => random(1, 10000))
}

function edges(random: Random) {
  const n = 200000
  const top = 1000000000
  return [
    "1\n1 1",
    `2\n${top} ${top}\n1 ${top}`,
    "3\n1 4\n5 9\n5 2",
    build(n, () => 1, () => top),
    build(n, () => 1, (i) => n - i),
    build(n, (i) => i + 1, (i) => n - i),
    build(n, (i) => n - i, (i) => i + 1),
    build(n, (i) => 5000 * (i + 1), () => 5000),
    build(n, (i) => 5000 * (i + 1), () => 1),
    build(n, () => random(1, 1000), () => random(1, 3)),
    build(n, () => random(1, top), () => random(1, top)),
    build(2500, () => random(1, 20000), () => random(1, 15)),
  ]
}
