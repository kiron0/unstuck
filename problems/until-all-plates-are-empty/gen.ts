function build(n: number, plate: (i: number) => number) {
  return `${n}\n${Array.from({ length: n }, (_, i) => plate(i)).join(" ")}`
}

function small(random: Random) {
  const low = random(1, 3)
  return build(random(1, 5), () => random(low, 3))
}

function large(random: Random) {
  return build(150, () => random(1, 3))
}

function edges(random: Random) {
  return [
    "1\n1",
    "1\n2",
    "1\n3",
    "2\n3 3",
    "3\n1 2 3",
    build(150, () => 1),
    build(150, () => 2),
    build(150, () => 3),
    build(149, (i) => 1 + (i % 3)),
    build(150, (i) => (i === 149 ? 3 : 1)),
    build(150, (i) => (i < 75 ? 1 : 3)),
    build(6, () => random(1, 3)),
    build(7, () => random(1, 2)),
  ]
}
