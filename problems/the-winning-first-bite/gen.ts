function build(plates: number[]) {
  return `${plates.length}\n${plates.join(" ")}`
}

function row(length: number, biscuits: (i: number) => number) {
  return build(Array.from({ length }, (_, i) => biscuits(i)))
}

function small(random: Random) {
  const most = [3, 6, 9][random(0, 2)]
  const plates = Array.from({ length: random(1, 4) }, () => random(1, most))
  const total = plates.reduce((a, b) => a ^ b, 0)
  if (plates.length < 4 && total > 0 && total <= 9 && random(0, 2) === 0) plates.push(total)
  return build(plates)
}

function large(random: Random) {
  return row(200000, () => random(1, 1000000000))
}

function edges(random: Random) {
  const n = 200000
  const top = 1000000000
  return [
    "1\n1",
    "1\n1000000000",
    "2\n1000000000 1000000000",
    "3\n1 2 3",
    "3\n1 2 1000000000",
    "5\n1 1 2 3 9",
    row(n, () => top),
    row(n - 1, () => 1),
    row(n, (i) => (i < n - 1 ? 1 + (i % 2) : top)),
    row(n, (i) => 1 + Math.floor(i / 2)),
    row(n, (i) => (i === n - 1 ? 999999999 : random(1, 500))),
    row(n, (i) => i + 1),
  ]
}
