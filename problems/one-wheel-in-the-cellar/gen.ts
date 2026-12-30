function build(n: number, k: number, price: (i: number) => number) {
  return `${n} ${k}\n${Array.from({ length: n }, (_, i) => price(i)).join(" ")}`
}

function small(random: Random) {
  const most = random(2, 20)
  return build(random(1, 9), random(1, 5), () => random(1, most))
}

function large(random: Random) {
  return build(100000, 50, () => random(1, 1000000))
}

function edges(random: Random) {
  const n = 100000
  return [
    "1 1\n5",
    "2 50\n1 1000000",
    "2 50\n1000000 1",
    build(n, 50, () => 7),
    build(n, 50, (i) => i + 1),
    build(n, 50, (i) => n - i),
    build(n, 50, (i) => (i % 2 ? 1000000 : 1)),
    build(n, 49, (i) => 500000 + (i % 2 ? i : -i)),
    build(n, 1, () => random(1, 1000000)),
    build(n, 50, (i) => Math.round(500000 + 400000 * Math.sin(i / 300)) + random(-50, 50)),
    build(1000, 50, () => random(1, 1000000)),
    build(1000, 10, (i) => 1000 + Math.round(500 * Math.sin(i / 40)) + random(0, 90)),
    build(900, 50, () => random(1, 3)),
  ]
}
