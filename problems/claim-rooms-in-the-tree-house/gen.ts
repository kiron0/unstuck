function build(n: number, start: number, above: (room: number) => number) {
  return `${n} ${start}\n${Array.from({ length: n - 1 }, (_, i) => above(i + 2)).join(" ")}`
}

function small(random: Random) {
  const n = random(2, 8)
  const reach = random(1, 7)
  return build(n, random(1, n), (room) => random(Math.max(1, room - reach), room - 1))
}

function large(random: Random) {
  return build(200000, random(1, 300), (room) => random(1, room - 1))
}

function edges(random: Random) {
  const n = 200000
  return [
    "2 1\n1",
    "2 2\n1",
    "4 3\n1 2 3",
    "5 3\n1 2 3 4",
    "4 1\n1 1 1",
    build(n, n, (room) => room - 1),
    build(n, n / 2, (room) => room - 1),
    build(n, n / 2 + 1, (room) => room - 1),
    build(n, 1, () => 1),
    build(n, n, () => 1),
    build(n, 1, (room) => room >> 1),
    build(n, 2, (room) => room >> 1),
    build(n, random(1000, 100000), (room) => random(Math.max(1, room - 3), room - 1)),
  ]
}
