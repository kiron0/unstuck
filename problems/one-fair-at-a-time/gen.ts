function build(k: number, w: number, fairs: number[][]) {
  return `${fairs.length} ${k} ${w}\n${fairs.map((fair) => fair.join(" ")).join("\n")}`
}

function some(random: Random, n: number, needed: number, profit: number) {
  return Array.from({ length: n }, () => [random(0, needed), random(0, profit)])
}

function small(random: Random) {
  const n = random(1, 8)
  return build(random(1, n), random(0, 6), some(random, n, random(1, 20), random(1, 8)))
}

function large(random: Random) {
  return build(200000, 1000, some(random, 200000, 1000000000, 20000))
}

function edges(random: Random) {
  const n = 200000
  const top = 1000000000
  return [
    "1 1 0\n0 0",
    "1 1 0\n1 5",
    "2 2 0\n0 1\n1 5",
    build(n, top, Array.from({ length: n }, () => [top, top])),
    build(n, 0, Array.from({ length: n }, (_, i) => [i, 1])),
    build(n, 0, Array.from({ length: n }, (_, i) => [n - i - 1, 1])),
    build(n, 0, Array.from({ length: n }, () => [0, 0])),
    build(n / 2, top, some(random, n, top, top)),
    build(1, top, some(random, n, top, top)),
    build(n, 0, Array.from({ length: n }, (_, i) => [i + 1, top])),
    build(6, 5, some(random, 14, 60, 15)),
    build(13, 3, some(random, 14, 90, 12)),
    build(9, 2, some(random, 14, 40, 9)),
  ]
}
