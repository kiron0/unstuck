function build(random: Random, r: number, c: number, q: number, share: number, most: number, whole = false) {
  const pair = (last: number) => {
    const ends = [random(1, last), random(1, last)]
    return ends.sort((one, other) => one - other)
  }
  const events = Array.from({ length: q }, (_, i) => {
    if (i < q - 1 && random(1, 100) > share) return `1 ${random(1, r)} ${random(1, c)} ${random(0, most)}`
    if (whole) return `2 ${r > 1 ? 2 : 1} ${c > 1 ? 2 : 1} ${r} ${c}`
    const [top, bottom] = pair(r)
    const [left, right] = pair(c)
    return `2 ${top} ${left} ${bottom} ${right}`
  })
  return [`${r} ${c} ${q}`, ...events].join("\n")
}

function small(random: Random) {
  return build(random, random(1, 6), random(1, 6), random(1, 14), random(20, 70), random(0, 1) ? 3 : 1000)
}

function large(random: Random) {
  return build(random, 1000, 1000, 100000, 50, 1000000)
}

function edges(random: Random) {
  return [
    "1 1 1\n2 1 1 1 1",
    "1 1 3\n1 1 1 1000000\n1 1 1 0\n2 1 1 1 1",
    build(random, 1000, 1000, 100000, 0, 1000000),
    build(random, 1000, 1000, 100000, 100, 0),
    build(random, 992, 992, 100000, 50, 1000000, true),
    build(random, 1, 1000, 100000, 50, 1000000),
    build(random, 1000, 1, 100000, 50, 1000000),
    build(random, 512, 511, 100000, 50, 1000000),
    build(random, 1000, 1000, 3000, 30, 1000000),
    build(random, 30, 20, 3000, 50, 1000000),
    build(random, 3, 1000, 3000, 50, 100),
    build(random, 5, 5, 3000, 50, 5),
  ]
}
