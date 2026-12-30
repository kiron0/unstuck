function build(n: number, strength: (i: number) => number) {
  return `${n}\n${Array.from({ length: n }, (_, i) => strength(i)).join(" ")}`
}

function small(random: Random) {
  const most = random(1, 9)
  return build(random(1, 10), () => random(1, most))
}

function large(random: Random) {
  return build(200000, () => random(1, 1000000000))
}

function hills(random: Random, n: number, long: number) {
  let height = 1000000
  let step = 1
  let left = 0
  return build(n, () => {
    if (!left--) {
      left = random(0, long)
      step = random(-1, 1)
    }
    height += step
    return height
  })
}

function edges(random: Random) {
  const n = 200000
  return [
    "1\n1000000000",
    "2\n1 1",
    "2\n2 1",
    build(n, (i) => i + 1),
    build(n, (i) => n - i),
    build(n, () => 5),
    build(n, (i) => Math.min(i, n - i) + 1),
    build(n, (i) => Math.max(i, n - i)),
    build(n, (i) => (i % 2) + 1),
    hills(random, n, 1000),
    hills(random, 2000, 30),
    hills(random, 1999, 5),
    build(2000, () => random(1, 3)),
  ]
}
