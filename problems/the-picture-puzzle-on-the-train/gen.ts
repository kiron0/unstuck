function shuffle(random: Random) {
  const tiles = [0, 1, 2, 3, 4, 5, 6, 7]
  for (let i = 7; i > 0; i--) {
    const j = random(0, i)
    ;[tiles[i], tiles[j]] = [tiles[j], tiles[i]]
  }
  return tiles
}

function walk(random: Random, steps: number) {
  const tiles = [1, 2, 3, 4, 5, 6, 7, 0]
  for (let i = 0; i < steps; i++) {
    const gap = tiles.indexOf(0)
    const places = [gap - 4, gap + 4, gap % 4 ? gap - 1 : -1, gap % 4 < 3 ? gap + 1 : -1].filter((place) => place >= 0 && place < 8)
    const place = places[random(0, places.length - 1)]
    ;[tiles[gap], tiles[place]] = [tiles[place], tiles[gap]]
  }
  return tiles
}

function build(trays: number[][]) {
  return [trays.length, ...trays.map((tray) => tray.join(" "))].join("\n")
}

function orders(rest: number[]): number[][] {
  if (!rest.length) return [[]]
  return rest.flatMap((tile) => orders(rest.filter((other) => other !== tile)).map((order) => [tile, ...order]))
}

function small(random: Random) {
  return build(Array.from({ length: random(1, 2) }, () => (random(0, 2) ? walk(random, random(0, 40)) : shuffle(random))))
}

function large(random: Random) {
  return build(Array.from({ length: 100000 }, () => shuffle(random)))
}

function edges(random: Random) {
  return [
    build([[1, 2, 3, 4, 5, 6, 7, 0]]),
    build([[2, 1, 3, 4, 5, 6, 7, 0]]),
    build([[1, 2, 3, 0, 4, 5, 6, 7]]),
    build([[1, 2, 3, 5, 0, 4, 6, 7]]),
    build(orders([0, 1, 2, 3, 4, 5, 6, 7])),
    build(Array.from({ length: 100000 }, () => walk(random, 200))),
    build(Array.from({ length: 100000 }, () => [7, 6, 5, 4, 3, 2, 1, 0])),
  ]
}
