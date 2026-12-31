function build(n: number, roads: number[][]) {
  return [`${n} ${roads.length}`, ...roads.map((road) => road.join(" "))].join("\n")
}

function land(random: Random, n: number, m: number, far: number) {
  const roads = Array.from({ length: m }, () => {
    const a = random(1, n)
    const low = Math.max(1, a - far)
    const high = Math.min(n, a + far)
    let b = random(low, high)
    while (b === a) b = random(low, high)
    return [a, b]
  })
  return build(n, roads)
}

function small(random: Random) {
  const n = random(2, 6)
  return land(random, n, random(1, 11), random(1, 5))
}

function large(random: Random) {
  return land(random, 500, 2000, 30)
}

function edges(random: Random) {
  const layers = Array.from({ length: 1960 }, (_, i) => {
    const step = Math.floor(i / 40) % 10
    return [2 + step * 40 + (i % 40), 2 + (step + 1) * 40 + random(0, 39)]
  })
  return [
    "2 1\n1 2",
    "2 1\n2 1",
    build(2, Array.from({ length: 2000 }, () => [1, 2])),
    build(500, Array.from({ length: 499 }, (_, i) => [i + 1, i + 2])),
    build(500, [
      ...Array.from({ length: 498 }, (_, i) => [1, i + 2]),
      ...Array.from({ length: 498 }, (_, i) => [i + 2, 500]),
      ...Array.from({ length: 1000 }, (_, i) => [2 + (i % 498), 2 + ((i * 7 + 1) % 498)]).filter(([a, b]) => a !== b),
    ]),
    build(442, [
      ...Array.from({ length: 20 }, (_, i) => [1, i + 2]),
      ...Array.from({ length: 20 }, (_, i) => [402 + i, 442]),
      ...layers,
    ]),
    land(random, 30, 2000, 30),
    land(random, 12, 14, 12),
  ]
}
