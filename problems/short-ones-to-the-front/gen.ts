function build(random: Random, n: number, mark: number, height: (place: number) => number, mixed = true) {
  const line = Array.from({ length: n }, (_, i) => i + 1)
  for (let i = n - 1; mixed && i > 0; i--) {
    const j = random(0, i)
    ;[line[i], line[j]] = [line[j], line[i]]
  }
  const heights = new Array<number>(n)
  const after = new Array<number>(n)
  line.forEach((child, place) => {
    heights[child - 1] = height(place)
    after[child - 1] = line[place + 1] ?? 0
  })
  return `${n} ${mark} ${line[0]}\n${heights.join(" ")}\n${after.join(" ")}`
}

function small(random: Random) {
  const most = [3, 6, 200][random(0, 2)]
  return build(random, random(1, 12), random(1, most), () => random(1, most))
}

function large(random: Random) {
  return build(random, 200000, 500000, () => random(1, 1000000))
}

function edges(random: Random) {
  const n = 200000
  const top = 1000000
  return [
    "1 1 1\n1\n0",
    "1 2 1\n1\n0",
    build(random, n, 1, () => random(1, top)),
    build(random, n, top, () => random(1, top)),
    build(random, n, 5, () => 5),
    build(random, n, 6, () => 5),
    build(random, n, 100, (i) => (i % 2 ? 99 : 100)),
    build(random, n, n / 2, (i) => i + 1, false),
    build(random, n, n / 2, (i) => n - i, false),
    build(random, n, 50, (i) => (i === n - 1 ? 1 : 60)),
    build(random, n, 50, (i) => (i === 0 ? 60 : 1)),
    build(random, 300, 50, () => random(40, 60)),
  ]
}
