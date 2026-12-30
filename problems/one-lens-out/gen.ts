function build(n: number, strength: (i: number) => number) {
  return `${n}\n${Array.from({ length: n }, (_, i) => strength(i)).join(" ")}`
}

function small(random: Random) {
  const most = [5, 30, 1000, 1000000000][random(0, 3)]
  return build(random(1, 9), () => random(1, most))
}

function large(random: Random) {
  return build(200000, () => random(0, 499999999) * 2 + 1)
}

function edges(random: Random) {
  const n = 200000
  return [
    "1\n7",
    "1\n1000000",
    "2\n1000000000 999999999",
    build(n, () => 1),
    build(n, () => 999999999),
    build(n, () => 1000000000),
    build(n, (i) => (i === n / 2 ? 1000000 : 3)),
    build(n, (i) => (i === 5 || i === n - 1 ? 1000000 : 7)),
    build(2500, () => random(0, 499999999) * 2 + 1),
    build(2500, (i) => (i % 500 ? random(0, 49999999) * 10 + 3 : 20)),
    build(2500, (i) => (i === 1234 ? 2000000 : random(0, 499999) * 2 + 1)),
  ]
}
