function build(ramps: number[][]) {
  return [ramps.length, ...ramps.map((ramp) => ramp.join(" "))].join("\n")
}

function list(length: number, ramp: (i: number) => number[]) {
  return Array.from({ length }, (_, i) => ramp(i))
}

function any(random: Random, columns: number, most: number) {
  const m = random(1, most)
  return [random(1, columns), m, random(0, m - 1), random(0, m - 1)]
}

function small(random: Random) {
  const most = [6, 30, 1000][random(0, 2)]
  return build(list(random(1, 5), () => any(random, most, most)))
}

function large(random: Random) {
  return build(list(10000, () => {
    const m = random(900000000, 1000000000)
    return [random(900000000, 1000000000), m, random(0, m - 1), random(0, m - 1)]
  }))
}

function edges(random: Random) {
  const top = 1000000000
  return [
    "1\n1 1 0 0",
    `1\n${top} ${top} 999999999 999999999`,
    `1\n${top} ${top} 0 999999999`,
    `1\n${top} ${top} 1 0`,
    `1\n${top} 1 0 0`,
    build([[1, 2, 1, 1], [2, 2, 1, 1], [6, 6, 1, 0], [7, 6, 1, 0]]),
    `2\n${top} 701408733 433494437 0\n701408733 701408733 433494437 701408732`,
    `2\n1 ${top} 999999999 999999999\n2 ${top} 999999999 1`,
    build(list(10000, () => any(random, 150, 150))),
    build(list(20, () => any(random, 90000, 90000))),
    build(list(10000, () => any(random, top, top))),
    build(list(10000, () => any(random, top, 50))),
  ]
}
