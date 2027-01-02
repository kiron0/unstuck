function build(h: number, w: number, plant: (row: number, column: number) => boolean) {
  const rows = Array.from({ length: h }, (_, row) => Array.from({ length: w }, (_, column) => (plant(row, column) ? "*" : ".")).join(""))
  return `${h} ${w}\n${rows.join("\n")}`
}

function small(random: Random) {
  const share = random(30, 90)
  return build(random(1, 3), random(1, 4), () => random(1, 100) <= share)
}

function large(random: Random) {
  const share = random(45, 80)
  return build(60, 60, () => random(1, 100) <= share)
}

function edges(random: Random) {
  return [
    "1 1\n.",
    "1 1\n*",
    "1 3\n*.*",
    "3 3\n.*.\n***\n.*.",
    "2 2\n*.\n.*",
    "4 4\n.**.\n*..*\n*..*\n.**.",
    build(60, 60, () => true),
    build(60, 60, () => false),
    build(59, 59, () => true),
    build(60, 60, (row, column) => (row + column) % 2 === 0),
    build(1, 60, () => true),
    build(60, 1, (row) => row % 4 !== 3),
    build(60, 60, (row, column) => row % 2 === 0 || column % 2 === 0),
    build(60, 60, (row, column) => row % 2 === 0 || column === (row % 4 === 1 ? 0 : 59)),
    build(60, 60, () => random(1, 100) <= 62),
  ]
}
