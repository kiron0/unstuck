function build(lo: number, hi: number, changes: number[]) {
  return `${changes.length} ${lo} ${hi}\n${changes.join(" ")}`
}

function some(random: Random, n: number, most: number, wide: number) {
  const one = random(-wide, wide)
  const other = random(-wide, wide)
  return build(Math.min(one, other), Math.max(one, other), Array.from({ length: n }, () => random(-most, most)))
}

function small(random: Random) {
  const most = random(0, 10)
  return some(random, random(1, 10), most, most + 3)
}

function large(random: Random) {
  return some(random, 100000, 1000000, 100000000)
}

function edges(random: Random) {
  const n = 100000
  const far = 100000000000
  return [
    "1 0 0\n0",
    "1 0 0\n1",
    build(0, 0, Array.from({ length: n }, () => 0)),
    build(-far, far, Array.from({ length: n }, () => 1000000)),
    build(far, far, Array.from({ length: n }, () => 1000000)),
    build(-far, -far, Array.from({ length: n }, () => -1000000)),
    build(1, 1, Array.from({ length: n }, (_, i) => (i % 2 ? -1 : 1))),
    build(-5, 5, Array.from({ length: n }, (_, i) => (i % 2 ? -i : i))),
    some(random, 5000, 1000000, 30000000),
    some(random, 5000, 3, 40),
    build(0, 7, Array.from({ length: 5000 }, () => random(-1, 1))),
  ]
}
