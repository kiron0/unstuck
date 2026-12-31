function build(n: number, number: (i: number) => number) {
  return `${n}\n${Array.from({ length: n - 2 }, (_, i) => number(i)).join(" ")}`
}

function small(random: Random) {
  const n = random(3, 11)
  const most = [n, Math.min(n, 3)][random(0, 1)]
  return build(n, () => random(1, most))
}

function large(random: Random) {
  return build(200000, () => random(1, 200000))
}

function edges(random: Random) {
  const n = 200000
  return [
    "3\n3",
    "3\n1",
    build(n, () => 1),
    build(n, () => n),
    build(n, (i) => i + 2),
    build(n, (i) => n - 1 - i),
    build(n, (i) => n - (i >> 1)),
    build(n, (i) => 1 + (i % 2) * (n - 1)),
    build(n, () => random(1, 400)),
    build(2000, () => random(1, 2000)),
    build(2000, (i) => (i % 2 ? random(1, 40) : random(1900, 2000))),
  ]
}
