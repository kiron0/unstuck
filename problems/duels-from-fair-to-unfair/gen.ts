function build(k: number, strengths: number[]) {
  return `${strengths.length} ${k}\n${strengths.join(" ")}`
}

function list(n: number, strength: (i: number) => number) {
  return Array.from({ length: n }, (_, i) => strength(i))
}

function small(random: Random) {
  const n = random(2, 9)
  const most = [3, 15, 1000][random(0, 2)]
  return build(random(1, (n * (n - 1)) / 2), list(n, () => random(0, most)))
}

function large(random: Random) {
  return build(random(1000000000, 4000000000), list(100000, () => random(0, 1000000000)))
}

function edges(random: Random) {
  const n = 100000
  const all = (n * (n - 1)) / 2
  const top = 1000000000
  return [
    "2 1\n0 1000000000",
    "2 1\n8 8",
    build(1, list(n, () => random(0, top))),
    build(all, list(n, () => random(0, top))),
    build(all / 2, list(n, () => top)),
    build(all, list(n, (i) => (i === 500 ? 0 : top))),
    build(all - n + 1, list(n, (i) => (i === 500 ? 0 : top))),
    build(all - n + 2, list(n, (i) => (i === 500 ? 0 : top))),
    build(n - 1, list(n, (i) => (n - i) * 10000)),
    build(n, list(n, (i) => (n - i) * 10000)),
    build(700000, list(1500, () => random(0, 5000))),
    build(1000, list(1500, () => random(0, top))),
  ]
}
