function build(c: number, heights: number[]) {
  const sorted = [...new Set(heights)].sort((one, other) => one - other)
  return `${sorted.length} ${c}\n${sorted.join(" ")}`
}

function small(random: Random) {
  const most = [12, 60, 1000000][random(0, 2)]
  const c = random(1, [20, 500, 1000000000000][random(0, 2)])
  return build(c, [random(1, 5), most, ...Array.from({ length: random(0, 12) }, () => random(1, most))])
}

function large(random: Random) {
  const start = random(1, 200000)
  return build(random(1, 1000000), Array.from({ length: 200000 }, (_, i) => start + 4 * i))
}

function edges(random: Random) {
  const list = (length: number, height: (i: number) => number) => Array.from({ length }, (_, i) => height(i))
  const steps: number[] = [1]
  while (steps.length < 200000) steps.push(steps[steps.length - 1] + random(1, 8))
  return [
    "2 1\n1 2",
    "2 1000000000000\n1 1000000",
    "4 1\n1 2 3 1000",
    build(1, list(200000, (i) => 5 * i + 1)),
    build(1000000000000, list(200000, (i) => 5 * i + 1)),
    build(10000, list(200000, (i) => i + 1)),
    build(5000000, steps),
    build(100, [...list(199999, (i) => i + 1), 1000000]),
    build(300, list(2500, () => random(1, 100000))),
    build(1000000, list(2500, () => random(1, 1000000))),
    build(20, list(2000, (i) => i * i > 900000 ? 900000 + i : i * i + 1)),
  ]
}
