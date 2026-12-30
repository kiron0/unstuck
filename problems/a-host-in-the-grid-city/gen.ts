function build(homes: number[][]) {
  return [homes.length, ...homes.map((home) => home.join(" "))].join("\n")
}

function city(random: Random, n: number, most: number) {
  return Array.from({ length: n }, () => [random(0, most), random(0, most)])
}

function small(random: Random) {
  return build(city(random, random(2, 8), random(0, 12)))
}

function large(random: Random) {
  return build(city(random, 200000, 1000000000))
}

function edges(random: Random) {
  const top = 1000000000
  return [
    build([[0, 0], [top, top]]),
    build([[top, 0], [0, top]]),
    build([[5, 5], [5, 5]]),
    build([[0, 0], [top, top], [top, 0], [0, top], [top / 2, top / 2]]),
    build(Array.from({ length: 200000 }, (_, i) => [i, 200000 - i])),
    build(Array.from({ length: 200000 }, () => [top, top])),
    build(city(random, 1500, top)),
    build(city(random, 1500, 40)),
  ]
}
