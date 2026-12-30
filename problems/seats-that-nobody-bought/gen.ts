function build(sold: number[], guests: number[]) {
  return `${sold.length} ${guests.length}\n${sold.join(" ")}\n${guests.join(" ")}`
}

function seats(random: Random, n: number, most: number) {
  const chosen = new Set<number>()
  while (chosen.size < n) chosen.add(random(1, most))
  return [...chosen].sort((one, other) => one - other)
}

function numbers(random: Random, q: number, most: number) {
  return Array.from({ length: q }, () => random(1, most))
}

function small(random: Random) {
  const most = random(1, 30)
  return build(seats(random, random(1, most), most), numbers(random, random(1, 8), 25))
}

function large(random: Random) {
  return build(seats(random, 100000, 1000000000), numbers(random, 100000, 1000000000))
}

function edges(random: Random) {
  const first = Array.from({ length: 100000 }, (_, i) => i + 1)
  return [
    build([1], [1]),
    build([1000000000], [999999999, 1000000000]),
    build(first, numbers(random, 100000, 1000000000)),
    build(first.map((seat) => 2 * seat), numbers(random, 100000, 100100)),
    build(first.map((seat) => 999900000 + seat), numbers(random, 100000, 1000000000)),
    build(seats(random, 1000, 3000), numbers(random, 100, 2500)),
  ]
}
