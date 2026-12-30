function build(points: number[][]) {
  const poles = [...new Set(points.map(([x, y]) => `${x} ${y}`))]
  return [poles.length, ...poles].join("\n")
}

function cloud(random: Random, n: number, wide: number, high: number) {
  return Array.from({ length: n }, () => [random(-wide, wide), random(-high, high)])
}

function circle(random: Random, n: number, wide: number, high: number) {
  return Array.from({ length: n }, () => {
    const turn = (random(0, 1000000) / 1000000) * 2 * Math.PI
    return [Math.round(Math.cos(turn) * wide), Math.round(Math.sin(turn) * high)]
  })
}

function small(random: Random) {
  const size = random(1, 30)
  const shape = random(0, 1) ? cloud : circle
  return build([[size + 1, 0], ...shape(random, random(1, 14), size, random(0, size))])
}

function large(random: Random) {
  return build(circle(random, 100000, 1000000, 1000000))
}

function edges(random: Random) {
  const full = 1000000
  return [
    build([[0, 0], [0, 1]]),
    build([[-full, -full], [full, full], [full, -full], [-full, full]]),
    build(Array.from({ length: 100000 }, (_, i) => [i, -i])),
    build(Array.from({ length: 100000 }, (_, i) => [7, i])),
    build(Array.from({ length: 100000 }, (_, i) => [i % 316, Math.floor(i / 316)])),
    build(cloud(random, 100000, full, full)),
    build(circle(random, 100000, full, 300000)),
    build(circle(random, 1500, full, 1000)),
    build(circle(random, 1500, 900, 900)),
  ]
}
