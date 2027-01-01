function build(h: number, w: number, stone: (r: number, c: number) => boolean) {
  const lines = Array.from({ length: h }, (_, r) => Array.from({ length: w }, (_, c) => (stone(r, c) ? "#" : ".")).join(""))
  return [`${h} ${w}`, ...lines].join("\n")
}

function small(random: Random) {
  const share = random(5, 70)
  return build(random(1, 6), random(1, 6), () => random(1, 100) <= share)
}

function large(random: Random) {
  return build(60, 60, () => random(1, 100) <= 30)
}

function edges(random: Random) {
  return [
    "1 1\n.",
    "1 1\n#",
    build(60, 60, () => false),
    build(60, 60, () => true),
    build(59, 59, () => false),
    build(60, 1, () => false),
    build(1, 60, (_, c) => c % 7 === 3),
    build(60, 60, (r, c) => r % 2 === 1 && c !== (r % 4 === 1 ? 59 : 0)),
    build(60, 60, (r, c) => r % 2 === 1 && c % 2 === 1),
    build(60, 60, () => random(1, 100) <= 15),
    build(60, 60, () => random(1, 100) <= 42),
    build(60, 9, () => random(1, 100) <= 25),
    build(50, 8, () => random(1, 100) <= 35),
  ]
}
