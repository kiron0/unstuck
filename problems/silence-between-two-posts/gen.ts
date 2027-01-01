function build(h: number, w: number, a: [number, number], b: [number, number], post: (row: number, column: number) => boolean) {
  const rows = Array.from({ length: h }, (_, row) =>
    Array.from({ length: w }, (_, column) => {
      if (row === a[0] && column === a[1]) return "A"
      if (row === b[0] && column === b[1]) return "B"
      return post(row, column) ? "#" : "."
    }).join(""),
  )
  return `${h} ${w}\n${rows.join("\n")}`
}

function field(random: Random, h: number, w: number, share: number) {
  const a = random(0, h * w - 1)
  const b = (a + random(1, h * w - 1)) % (h * w)
  return build(h, w, [Math.floor(a / w), a % w], [Math.floor(b / w), b % w], () => random(1, 100) <= share)
}

function small(random: Random) {
  const h = random(1, 5)
  const w = random(h === 1 ? 2 : 1, 5)
  for (let share = random(20, 90); ; share -= 10) {
    const text = field(random, h, w, share)
    if (text.split("#").length <= 11) return text
  }
}

function large(random: Random) {
  return build(100, 100, [random(0, 49), random(0, 49)], [random(50, 99), random(50, 99)], () => random(1, 100) <= 60)
}

function edges(random: Random) {
  return [
    "1 2\nAB",
    "3 1\nA\n#\nB",
    "2 2\nA#\n#B",
    "2 2\nA.\n.B",
    "2 2\nA.\n#B",
    "3 3\nA#.\n.##\n..B",
    build(100, 100, [0, 0], [99, 99], () => true),
    build(100, 100, [0, 0], [0, 99], () => true),
    build(100, 100, [0, 50], [99, 50], () => true),
    build(100, 100, [0, 0], [99, 99], (row, column) => column === row || column === row + 1),
    build(2, 100, [0, 0], [1, 99], () => true),
    build(100, 100, [3, 4], [90, 80], () => random(1, 100) <= 3),
    build(100, 100, [0, 0], [99, 99], (row, column) => row < 50 === column < 50 || (row === 20 && column > 70)),
  ]
}
