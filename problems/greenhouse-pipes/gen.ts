function build(n: number, m: number, dry: (i: number, j: number) => boolean) {
  const rows = Array.from({ length: n }, (_, i) => Array.from({ length: m }, (_, j) => (dry(i, j) ? "#" : ".")).join(""))
  return `${n} ${m}\n${rows.join("\n")}`
}

function small(random: Random) {
  const chance = random(10, 70)
  return build(random(1, 7), random(1, 7), () => random(1, 100) <= chance)
}

function large(random: Random) {
  return build(300, 300, () => random(1, 300) <= 2)
}

function edges(random: Random) {
  return [
    "1 1\n.",
    "1 1\n#",
    "1 4\n####",
    "4 1\n#\n#\n#\n#",
    "2 2\n##\n#.",
    "3 3\n###\n#..\n#..",
    build(300, 300, () => true),
    build(300, 300, () => false),
    build(300, 300, (i, j) => j <= 299 - i),
    build(300, 300, (i, j) => j === i || j === i - 1),
    build(300, 300, (i, j) => (i < 150 ? j < 150 : j < 149)),
    build(300, 300, (i, j) => i < 3 || j < 4),
    build(12, 300, () => random(1, 100) <= 2),
  ]
}
