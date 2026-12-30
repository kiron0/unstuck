function build(k: number, groups: number[][]) {
  return [`${groups.length} ${k}`, ...groups.map((group) => group.join(" "))].join("\n")
}

function some(random: Random, n: number, last: number, longest: number) {
  return Array.from({ length: n }, () => {
    const start = random(0, last - 1)
    return [start, Math.min(last, start + random(1, longest))]
  })
}

function small(random: Random) {
  const last = random(2, 14)
  return build(random(1, 4), some(random, random(1, 9), last, random(1, last)))
}

function large(random: Random) {
  return build(100, some(random, 200000, 1000000000, 2000000))
}

function edges(random: Random) {
  const full = 200000
  return [
    build(1, [[0, 1000000000]]),
    build(100, [[3, 5], [3, 5], [3, 5]]),
    build(2, Array.from({ length: 9 }, () => [4, 6])),
    build(1, Array.from({ length: full }, (_, i) => [i, i + 1])),
    build(100, Array.from({ length: full }, (_, i) => [i, i + 1000])),
    build(100, some(random, full, 1000000000, 1000000000)),
    build(37, some(random, full, 5000, 300)),
    build(100, Array.from({ length: full }, (_, i) => [full - i, full + i + 1])),
  ]
}
