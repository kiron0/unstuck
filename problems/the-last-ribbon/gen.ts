function build(length: number, colour: (i: number) => number) {
  return `${length}\n${Array.from({ length }, (_, i) => "rgb"[colour(i)]).join("")}`
}

function small(random: Random) {
  const kinds = random(1, 2)
  return build(random(1, [4, 12, 40][random(0, 2)]), () => random(0, kinds))
}

function large(random: Random) {
  return build(random(399990, 400000), () => random(0, 2))
}

function edges(random: Random) {
  const power = 3 ** 11
  return [
    "1\nb",
    "2\ngg",
    "2\nrb",
    "3\nrgb",
    "4\nbrgb",
    build(400000, () => 2),
    build(399999, () => 1),
    build(power, () => random(0, 2)),
    build(power + 1, () => random(0, 2)),
    build(2 * power, () => random(0, 2)),
    build(2 * power + 1, (i) => (i === power ? 1 : 0)),
    build(400000, (i) => (i === 0 ? 1 : 0)),
    build(400000, (i) => i % 3),
    build(1458, () => random(0, 2)),
    build(1459, () => random(0, 2)),
  ]
}
