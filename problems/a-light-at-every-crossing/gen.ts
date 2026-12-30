type Street = [number, number, number, number]

function turned([x1, y1, x2, y2]: Street): Street {
  return [y1, x1, y2, x2]
}

function build(random: Random, streets: Street[]) {
  for (let i = streets.length - 1; i > 0; i--) {
    const j = random(0, i)
    const street = streets[i]
    streets[i] = streets[j]
    streets[j] = street
  }
  const lines = streets.map(([x1, y1, x2, y2]) => (random(0, 1) ? [x1, y1, x2, y2] : [x2, y2, x1, y1]).join(" "))
  return [streets.length, ...lines].join("\n")
}

function rows(random: Random, size: number, longest: number, gap: number) {
  const streets: Street[] = []
  for (let y = 0; y <= size; y++) {
    let x = random(0, gap)
    while (x < size) {
      const end = Math.min(size, x + random(1, longest))
      streets.push([x, y, end, y])
      x = end + 1 + random(0, gap)
    }
  }
  return streets
}

function spread(random: Random, count: number, shortest: number, longest: number) {
  const step = Math.floor(1000000 / count)
  return Array.from({ length: count }, (_, i): Street => {
    const y = i * step + random(0, step - 1)
    const length = random(shortest, longest)
    const x = random(0, 1000000 - length)
    return [x, y, x + length, y]
  })
}

function small(random: Random) {
  const size = random(2, 6)
  const streets = [...rows(random, size, random(1, 6), 5), ...rows(random, size, random(1, 6), 5).map(turned)]
  return build(random, streets.slice(0, random(1, 40)))
}

function large(random: Random) {
  return build(random, [...spread(random, 50000, 1, 500000), ...spread(random, 50000, 1, 500000).map(turned)])
}

function edges(random: Random) {
  const all = 1000000
  return [
    `1\n0 0 ${all} 0`,
    `2\n0 ${all} ${all} ${all}\n${all} 0 ${all} ${all}`,
    build(random, [...spread(random, 50000, all, all), ...spread(random, 50000, all, all).map(turned)]),
    build(random, spread(random, 100000, 1, all)),
    build(random, spread(random, 100000, 1, all).map(turned)),
    build(random, [...spread(random, 50000, 1, 40), ...spread(random, 50000, 1, 40).map(turned)]),
    build(random, [...rows(random, 25, 5, 3), ...rows(random, 25, 5, 3).map(turned)]),
    build(random, [...spread(random, 1000, 1, all), ...spread(random, 1000, 1, all).map(turned)]),
  ]
}
