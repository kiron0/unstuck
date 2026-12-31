function build(farms: number[]) {
  return [farms.length, ...farms].join("\n")
}

function list(length: number, item: (i: number) => number) {
  return Array.from({ length }, (_, i) => item(i))
}

function small(random: Random) {
  const most = [30, 300, 3000][random(0, 2)]
  return build(list(random(1, 8), () => random(1, most)))
}

function large(random: Random) {
  return build(list(100, () => {
    const base = 8 * random(1, 1000000) * 1240 + 3
    return base - 8 * random(0, 1000)
  }).map((n) => Math.max(3, n)))
}

function edges(random: Random) {
  const top = 10000000000
  return [
    "1\n1",
    "1\n10000000000",
    build(list(100, (i) => i + 1)),
    build(list(100, (i) => top - i)),
    build(list(100, (i) => (100000 - i) ** 2)),
    build(list(100, (i) => (100000 - i) ** 2 - 1)),
    build(list(100, (i) => (99999 - i) ** 2 + 1)),
    build(list(17, (i) => 4 ** i)),
    build(list(15, (i) => 7 * 4 ** i)),
    build(list(100, (i) => 4 ** (i % 8) * (8 * random(0, 10000) + 7))),
    build(list(100, () => random(1, 70000) ** 2 + random(1, 70000) ** 2)),
    build(list(100, () => 4 ** random(0, 6) * random(1, 7))),
    build(list(100, () => top - 8 * random(0, 1000000) - 5)),
  ]
}
