function build(l: number, r: number, bowls: number[]) {
  return `${bowls.length} ${l} ${r}\n${bowls.join(" ")}`
}

function list(length: number, nuts: (i: number) => number) {
  return Array.from({ length }, (_, i) => nuts(i))
}

function small(random: Random) {
  const l = random(1, 6)
  const top = random(1, 60)
  return build(l, random(l, l + random(0, 14)), list(random(1, 7), () => random(1, top)))
}

function large(random: Random) {
  const top = 1000000000
  const l = random(1, 1000)
  return build(l, random(l, l * random(1, 1000)), list(200000, () => random(1, top)))
}

function edges(random: Random) {
  const n = 200000
  const top = 1000000000
  return [
    build(1, 1, [1]),
    build(2, 5, [1]),
    build(2, 3, [4]),
    build(1, 2, [3, 1]),
    build(3, 3, [5, 6, 7]),
    build(2, 7, [13, 9, 4, 2, 1, 30]),
    build(top, top, [top]),
    build(1, top, [top, top - 1]),
    build(1, top, list(n, () => random(1, top))),
    build(1, 1, list(n, () => random(1, top))),
    build(top, top, list(n, () => top)),
    build(7, 1000, list(n, (i) => i + 1)),
    build(3, 40, list(500, () => random(1, 300))),
  ]
}
