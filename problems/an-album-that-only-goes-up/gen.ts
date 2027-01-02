function build(heights: number[]) {
  return `${heights.length}\n${heights.join(" ")}`
}

function list(length: number, height: (i: number) => number) {
  return Array.from({ length }, (_, i) => height(i))
}

function small(random: Random) {
  const top = random(1, 30)
  return build(list(random(1, random(0, 1) ? 8 : 60), () => random(1, top)))
}

function large(random: Random) {
  return build(list(200000, () => random(1, 1000000000)))
}

function edges(random: Random) {
  const n = 200000
  return [
    build([1]),
    build([5, 5]),
    build([1, 2, 1, 2]),
    build([1000000000, 1]),
    build([1, 1000000000]),
    build([3, 1, 2, 2, 3]),
    build(list(n, () => 7)),
    build(list(n, (i) => i + 1)),
    build(list(n, (i) => n - i)),
    build(list(n, (i) => (i % 2 ? 1000000000 - i : i + 1))),
    build(list(n, () => random(1, 50))),
    build(list(n, (i) => (i % 1000) * 1000 + Math.floor(i / 1000) + 1)),
    build(list(1400, () => random(1, 200))),
  ]
}
