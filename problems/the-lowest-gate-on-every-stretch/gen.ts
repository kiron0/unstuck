function build(gates: number[]) {
  return `${gates.length}\n${gates.join(" ")}`
}

function small(random: Random) {
  const most = random(1, 12)
  return build(Array.from({ length: random(1, 14) }, () => random(1, most)))
}

function large(random: Random) {
  return build(Array.from({ length: 200000 }, () => random(1, 10000)))
}

function edges(random: Random) {
  const n = 200000
  return [
    build([1]),
    build([4, 4, 4]),
    build(Array.from({ length: n }, () => 10000)),
    build(Array.from({ length: n }, (_, i) => 1 + Math.floor(i / 20))),
    build(Array.from({ length: n }, (_, i) => 10000 - Math.floor(i / 20))),
    build(Array.from({ length: n }, (_, i) => (i % 2 ? 1 : 10000))),
    build(Array.from({ length: n }, () => random(1, 2))),
    build(Array.from({ length: 1900 }, () => random(1, 5))),
  ]
}
