function build(days: number[], passes: number[][]) {
  return [`${days.length} ${passes.length}`, days.join(" "), ...passes.map((pass) => pass.join(" "))].join("\n")
}

function calendar(random: Random, n: number, gap: number) {
  let day = 0
  return Array.from({ length: n }, () => (day += random(1, gap)))
}

function list(length: number, pass: (i: number) => number[]) {
  return Array.from({ length }, (_, i) => pass(i))
}

function small(random: Random) {
  const gap = random(1, 6)
  return build(calendar(random, random(1, 12), gap), list(random(1, 4), () => [random(1, 20), random(1, 20)]))
}

function large(random: Random) {
  return build(calendar(random, 200000, 5000), list(10, (i) => {
    const length = 7 * 3 ** i
    return [length, Math.floor(20 * length ** 0.8) + random(1, 40)]
  }))
}

function edges(random: Random) {
  const n = 200000
  const top = 1000000000
  return [
    "1 1\n1\n1 1",
    `1 1\n${top}\n${top} ${top}`,
    `2 1\n1 ${top}\n${top} 1`,
    `2 1\n1 ${top}\n999999999 1`,
    build(calendar(random, n, 1), [[1, top]]),
    build(calendar(random, n, 1), [[n, top], [n - 1, 1], [1, 1]]),
    build(calendar(random, n, 5000), list(10, () => [top, top])),
    build(calendar(random, n, 1), list(10, (i) => [i + 1, 100 * (i + 1) - i * i])),
    build(calendar(random, 400, 3), [[1, 3], [7, 9], [30, 24]]),
    build(calendar(random, 400, 9), list(10, (i) => [2 ** i, 10 * 2 ** i - 3 * i * i + 1])),
  ]
}
