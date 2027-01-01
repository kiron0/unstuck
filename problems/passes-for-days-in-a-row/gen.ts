function build(random: Random, k: number, tickets: number[]) {
  for (let i = tickets.length - 1; i > 0; i--) {
    const other = random(0, i)
    const day = tickets[i]
    tickets[i] = tickets[other]
    tickets[other] = day
  }
  return `${tickets.length} ${k}\n${tickets.join(" ")}`
}

function groups(random: Random, guests: number, k: number, top: number) {
  return Array.from({ length: guests }, () => random(1, top)).flatMap((day) =>
    Array.from({ length: k }, (_, i) => day + i),
  )
}

function small(random: Random) {
  const k = random(1, 4)
  const tickets = groups(random, random(1, Math.floor(12 / k)), k, random(1, 7))
  if (random(1, 3) === 1) tickets[random(0, tickets.length - 1)] = random(1, 8)
  return build(random, k, tickets)
}

function large(random: Random) {
  return build(random, 5, groups(random, 40000, 5, 30000))
}

function edges(random: Random) {
  const n = 200000
  const top = 1000000000
  return [
    build(random, 1, [7]),
    build(random, 2, [top, top - 1]),
    build(random, 2, [1, 3]),
    build(random, 3, [1, 2, 3, 4]),
    build(random, 2, [1, 1, 2, 3, 4, 4]),
    build(random, 1, Array.from({ length: n }, () => random(1, top))),
    build(random, n, Array.from({ length: n }, (_, i) => i + 1)),
    build(random, n, Array.from({ length: n }, () => 5)),
    build(random, 2, Array.from({ length: n }, (_, i) => 1 + (i % 2))),
    build(random, 1000, groups(random, 200, 1000, 50000)),
    build(random, 4, groups(random, 50000, 4, top - 10)),
    build(random, 100000, groups(random, 2, 100000, 300000)),
  ]
}
