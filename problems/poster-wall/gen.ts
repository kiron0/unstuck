function poster(random: Random, n: number, m: number) {
  const rows = [random(1, n), random(1, n)].sort((one, other) => one - other)
  const columns = [random(1, m), random(1, m)].sort((one, other) => one - other)
  return `${rows[0]} ${columns[0]} ${rows[1]} ${columns[1]}`
}

function build(n: number, m: number, k: number, next: (i: number) => string) {
  return `${n} ${m} ${k}\n${Array.from({ length: k }, (_, i) => next(i)).join("\n")}`
}

function small(random: Random) {
  const [n, m] = [random(1, 6), random(1, 6)]
  return build(n, m, random(1, 7), () => poster(random, n, m))
}

function large(random: Random) {
  return build(1000, 1000, 200000, () => poster(random, 1000, 1000))
}

function edges(random: Random) {
  return [
    "1 1 1\n1 1 1 1",
    "3 3 1\n1 1 1 1",
    "3 3 1\n3 3 3 3",
    "3 3 2\n1 1 2 2\n2 2 3 3",
    build(1000, 1000, 200000, () => "1 1 1000 1000"),
    build(1, 1000, 200000, () => poster(random, 1, 1000)),
    build(1000, 1, 200000, () => poster(random, 1000, 1)),
    build(1000, 1000, 200000, (i) => `${(i % 1000) + 1} ${(i % 997) + 1} ${(i % 1000) + 1} ${(i % 997) + 1}`),
    build(1000, 1000, 1, () => "500 500 500 500"),
    build(40, 50, 300, () => poster(random, 40, 50)),
  ]
}
