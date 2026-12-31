type Line = (i: number) => string

function build(random: Random, n: number, q: number, most: number, line: Line) {
  const prices = Array.from({ length: n }, () => random(0, most)).join(" ")
  return [`${n} ${q}`, prices, ...Array.from({ length: q - 1 }, (_, i) => line(i)), `2 1 ${n}`].join("\n")
}

function stretch(random: Random, n: number) {
  return [random(1, n), random(1, n)].sort((a, b) => a - b).join(" ")
}

function mixed(random: Random, n: number, q: number, most: number, changes: number) {
  return build(random, n, q, most, () => {
    const place = stretch(random, n)
    return random(1, 100) <= changes ? `1 ${place} ${random(0, most)} ${random(0, most)}` : `2 ${place}`
  })
}

function small(random: Random) {
  return mixed(random, random(1, 9), random(1, 9), [3, 999999][random(0, 1)], 60)
}

function large(random: Random) {
  return mixed(random, 50000, 50000, 999999, 50)
}

function edges(random: Random) {
  const n = 50000
  return [
    "1 1\n0\n2 1 1",
    "1 3\n999999\n1 1 1 999999 999999\n1 1 1 0 999999\n2 1 1",
    build(random, n, n, 999999, () => `1 1 ${n} 999999 999999`),
    build(random, n, n, 999999, (i) => (i % 2 ? `2 2 ${n - 1}` : `1 2 ${n - 1} 3 7`)),
    build(random, n, n, 999999, (i) => (i % 2 ? `2 ${i + 1} ${i + 1}` : `1 1 ${n} 1 1`)),
    build(random, n, n, 9, (i) => `1 ${i + 1} ${n} ${i % 3} ${i % 5}`),
    build(random, 1, n, 999999, () => `1 1 1 ${random(1, 9)} ${random(0, 9)}`),
    mixed(random, n, n, 999999, 95),
    mixed(random, 2000, 2000, 999999, 60),
    mixed(random, 1023, 3000, 5, 60),
  ]
}
