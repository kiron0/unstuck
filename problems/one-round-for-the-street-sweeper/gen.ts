function build(n: number, streets: number[][]) {
  return `${n} ${streets.length}\n${streets.map((street) => street.join(" ")).join("\n")}`
}

function round(random: Random, places: number[], m: number, twoWay: number) {
  const walk = [places[0]]
  while (walk.length < m) {
    const next = places[random(0, places.length - 1)]
    if (next !== walk[walk.length - 1] && (walk.length < m - 1 || next !== walk[0])) walk.push(next)
  }
  const streets = walk.map((place, i) => {
    const next = walk[(i + 1) % m]
    if (random(1, 100) > twoWay) return [place, next, 1]
    return random(0, 1) ? [place, next, 2] : [next, place, 2]
  })
  return streets.sort(() => random(0, 1) - 0.5)
}

function numbers(from: number, to: number) {
  return Array.from({ length: to - from + 1 }, (_, i) => from + i)
}

function small(random: Random) {
  const n = random(3, 6)
  const streets = round(random, numbers(1, n), random(3, 10), random(20, 90))
  if (random(0, 1)) {
    const street = streets[random(0, streets.length - 1)]
    street[2] = 1
    if (random(0, 1)) street.splice(0, 2, street[1], street[0])
  }
  return build(n, streets)
}

function large(random: Random) {
  return build(500, round(random, numbers(1, 500), 2000, 80))
}

function edges(random: Random) {
  const turned = round(random, numbers(1, 500), 2000, 50)
  const one = turned.findIndex(([, , type]) => type === 1)
  turned[one] = [turned[one][1], turned[one][0], 1]
  const ring = numbers(1, 500)
  return [
    build(2, [[1, 2, 1]]),
    build(2, [[1, 2, 1], [2, 1, 1]]),
    build(2, [[1, 2, 2], [1, 2, 2]]),
    build(2, [[1, 2, 1], [1, 2, 2]]),
    build(4, [[1, 2, 2], [2, 1, 2], [3, 4, 2], [4, 3, 2]]),
    build(5, [[3, 4, 2], [4, 3, 1]]),
    build(5, [[1, 2, 1], [3, 2, 2], [3, 4, 2], [4, 1, 1], [2, 4, 1], [2, 4, 2]]),
    build(500, ring.map((place) => [place, (place % 500) + 1, 1])),
    build(500, ring.map((place) => (place % 2 ? [place, (place % 500) + 1, 2] : [(place % 500) + 1, place, 2]))),
    build(500, turned),
    build(500, round(random, numbers(1, 500), 2000, 100)),
    build(30, round(random, numbers(1, 30), 2000, 100)),
    build(500, [...round(random, numbers(1, 250), 1000, 60), ...round(random, numbers(251, 500), 1000, 60)]),
  ]
}
