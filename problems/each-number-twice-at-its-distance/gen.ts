function build(numbers: number[]) {
  return `${numbers.length}\n${numbers.join(" ")}`
}

function different(random: Random, n: number, most: number) {
  const chosen = new Set<number>()
  while (chosen.size < n) chosen.add(random(1, most))
  return [...chosen]
}

function solvable(random: Random, n: number) {
  for (;;) {
    const row = new Array<number>(2 * n).fill(0)
    const chosen: number[] = []
    for (let i = 0; i < n; i++) {
      const at = row.indexOf(0)
      const places = row.map((_, place) => place).filter((place) => place > at && row[place] === 0 && !chosen.includes(place - at))
      if (places.length === 0) break
      const partner = places[random(0, places.length - 1)]
      row[at] = row[partner] = 1
      chosen.push(partner - at)
    }
    if (chosen.length === n) return chosen
  }
}

function small(random: Random) {
  const n = random(1, 7)
  return build(random(0, 3) ? solvable(random, n) : different(random, n, Math.min(19, 2 * n)))
}

function large(random: Random) {
  return build(solvable(random, 10))
}

function edges(random: Random) {
  const first = (n: number) => build(Array.from({ length: n }, (_, i) => i + 1))
  return [
    "1\n1",
    "1\n2",
    "1\n19",
    "2\n1 2",
    "2\n1 3",
    first(3),
    first(4),
    first(5),
    first(8),
    first(9),
    first(10),
    build(Array.from({ length: 10 }, (_, i) => 2 * i + 1)),
    build(Array.from({ length: 10 }, (_, i) => i + 2)),
    build(Array.from({ length: 10 }, (_, i) => i + 10)),
    build(Array.from({ length: 9 }, (_, i) => i + 2)),
    build([1, 2, 3, 4, 5, 6, 7, 8, 9, 11]),
    build(different(random, 10, 19)),
  ]
}
