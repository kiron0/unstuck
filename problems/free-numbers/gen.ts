function build(k: number, list: number[]) {
  return `${list.length} ${k}\n${list.join(" ")}`
}

function some(length: number, number: (i: number) => number) {
  return Array.from({ length }, (_, i) => number(i))
}

function small(random: Random) {
  const most = random(1, 14)
  const list = some(random(1, 12), () => (random(0, 9) ? random(1, most) : random(-1000000000, 1000000000)))
  return build(random(1, 6), list)
}

function large(random: Random) {
  return build(200000, some(200000, () => random(-20000, 400000)))
}

function edges(random: Random) {
  const M = 1000000000
  const n = 200000
  return [
    "1 1\n1",
    "1 1\n2",
    "1 2\n0",
    `2 3\n${-M} ${M}`,
    "3 2\n2 2 2",
    build(n, some(n, (i) => i + 1)),
    build(n, some(n, (i) => n - i)),
    build(1, some(n, (i) => i + 1)),
    build(n, some(n, (i) => 2 * i + 2)),
    build(n, some(n, () => random(-M, M))),
    build(n, some(n, () => 1)),
    build(100, some(1000, () => random(-50, 1100))),
    build(50, some(1500, () => random(1, 1500))),
  ]
}
