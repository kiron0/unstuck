function build(random: Random, n: number, mixed = true) {
  const order = Array.from({ length: n }, (_, i) => i + 1)
  for (let i = n - 1; mixed && i > 0; i--) {
    const other = random(0, i)
    const person = order[i]
    order[i] = order[other]
    order[other] = person
  }
  const behind = new Array<number>(n).fill(0)
  order.slice(1).forEach((person, i) => (behind[order[i] - 1] = person))
  return `${n} ${order[0]}\n${behind.join(" ")}`
}

function small(random: Random) {
  return build(random, random(1, 30))
}

function large(random: Random) {
  return build(random, random(199000, 200000))
}

function edges(random: Random) {
  return [
    "1 1\n0",
    "2 2\n0 1",
    "5 1\n2 3 4 5 0",
    build(random, 3),
    build(random, 4),
    build(random, 6, false),
    build(random, 8),
    build(random, 9),
    build(random, 10),
    build(random, 199396),
    build(random, 199710),
    build(random, 199711),
    build(random, 200000, false),
    build(random, 199999),
  ]
}
