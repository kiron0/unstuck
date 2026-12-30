function build(n: number, height: (i: number) => number) {
  return `${n}\n${Array.from({ length: n }, (_, i) => height(i)).join(" ")}`
}

function small(random: Random) {
  const most = random(1, 20)
  return build(random(2, 10), () => random(1, most))
}

function large(random: Random) {
  return build(200000, () => random(1, 1000000000))
}

function edges(random: Random) {
  const n = 200000
  return [
    "2\n1 1",
    "2\n1000000000 1",
    build(n, () => 1000000000),
    build(n, (i) => i + 1),
    build(n, (i) => n - i),
    build(n, (i) => Math.min(i, n - 1 - i) + 1),
    build(n, (i) => Math.max(i, n - 1 - i) + 1),
    build(n, (i) => (i === 70000 || i === 70001 ? 1000000000 : 1)),
    build(n, (i) => Math.ceil(1000000000 / (Math.abs(i - 100000) + 1))),
    build(5000, () => random(1, 1000000000)),
    build(5000, (i) => 1000 + random(-300, 300) + Math.round(900 * Math.sin(i / 700))),
    build(4999, (i) => Math.ceil(100000 / (Math.abs(i - 2500) + 1)) + random(0, 9)),
  ]
}
