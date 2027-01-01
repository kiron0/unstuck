function build(parts: number[]) {
  const marks: number[] = []
  let place = 0
  for (const part of parts) marks.push((place += part))
  const length = marks.pop()
  return `${length} ${marks.length}\n${marks.join(" ")}`
}

function list(length: number, part: (i: number) => number) {
  return build(Array.from({ length }, (_, i) => part(i)))
}

function small(random: Random) {
  const most = [2, 9, 100][random(0, 2)]
  return list(random(2, 12), () => random(1, random(0, 3) ? most : 3 * most))
}

function large(random: Random) {
  return list(1501, () => random(1, 600000))
}

function edges(random: Random) {
  const n = 1501
  return [
    "2 1\n1",
    "1000000000 1\n1",
    "1000000000 2\n1 999999999",
    "1000000000 2\n500000000 500000001",
    list(n, () => 1),
    list(n, () => 666222),
    list(n, (i) => i + 1),
    list(n, (i) => n - i),
    list(n, (i) => (i < n - 1 ? 1 : 999998500)),
    list(n, (i) => (i > 0 ? 1 : 999998500)),
    list(n, (i) => (i % 2 ? 1 : 1000000)),
    list(n, (i) => 1 + Math.abs(750 - i) * 800),
    list(n, () => (random(1, 40) === 1 ? random(1, 9000000) : random(1, 20))),
    list(30, (i) => 2 ** Math.min(i, 24)),
    list(120, () => random(1, 1000000)),
  ]
}
