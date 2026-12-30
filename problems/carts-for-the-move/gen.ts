type Offers = (i: number) => number[]

function day(random: Random, q: number, farthest: number, offers: Offers) {
  let count = 0
  const events = Array.from({ length: q }, (_, i) => {
    if (i && (i === q - 1 || random(0, 1))) return `2 ${random(0, farthest)}`
    return `1 ${offers(count++).join(" ")}`
  })
  return [q, ...events].join("\n")
}

function curve(i: number) {
  const b = 1000000 - 10 * (i % 100000)
  return [Math.floor((1000000 - b) ** 2 / 4), b]
}

function small(random: Random) {
  const q = random(2, 14)
  if (random(0, 1)) return day(random, q, 12, () => [random(0, 40), random(0, 9)])
  return day(random, q, 1000000, () => [random(0, 1000000) * 1000000, random(0, 1000000)])
}

function large(random: Random) {
  return day(random, 200000, 1000000, () => curve(random(0, 99999)))
}

function edges(random: Random) {
  const q = 200000
  return [
    "2\n1 1000000000000 1000000\n2 1000000",
    "3\n1 0 0\n2 0\n2 1000000",
    day(random, q, 1000000, curve),
    day(random, q, 1000000, (i) => curve(99999 - (i % 100000))),
    day(random, q, 1000000, () => [random(0, 1000000) * 1000000, random(0, 1000000)]),
    day(random, q, 1000000, (i) => [1000000000000 - i, 5]),
    day(random, 3000, 1000000, () => curve(random(0, 99999))),
    day(random, 3000, 500, () => [random(0, 100000), random(0, 300)]),
  ]
}
