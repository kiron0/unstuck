function build(road: number, start: number, places: number[], gift: (i: number) => number) {
  const sorted = [...new Set(places)].sort((a, b) => a - b)
  return [`${sorted.length} ${road} ${start}`, ...sorted.map((place, i) => `${place} ${gift(i)}`)].join("\n")
}

function list(length: number, value: (i: number) => number) {
  return Array.from({ length }, (_, i) => value(i))
}

function small(random: Random) {
  const road = random(2, [8, 20, 60][random(0, 2)])
  const most = Math.max(1, Math.floor(road / random(2, 4)))
  return build(road, random(1, most), list(random(0, 9), () => random(1, road - 1)), () => random(1, most))
}

function large(random: Random) {
  const road = 1000000000
  return build(road, 100000, list(200000, () => random(1, road - 1)), () => random(1, 12000))
}

function edges(random: Random) {
  const n = 200000
  const top = 1000000000
  return [
    "0 1 1",
    "0 5 4",
    "1 10 5\n5 5",
    "1 10 5\n6 5",
    "2 10 1\n1 1\n2 8",
    build(top, 1, [], () => 1),
    build(top, top, list(n, (i) => i + 1), () => top),
    build(top, 1, [1], () => top),
    build(n + 1, 1, list(n, (i) => i + 1), () => 1),
    build(n + 2, 1, list(n, (i) => i + 1), () => 1),
    build(top, n, list(n, (i) => i + 1), () => 5000),
    build(top, n, list(n, (i) => i + 1), () => 4999),
    build(top, n, list(n, (i) => i + 1), (i) => (i % 2 ? 1 : 9999)),
    build(100000, 300, list(1900, () => random(1, 99999)), () => random(1, 400)),
  ]
}
