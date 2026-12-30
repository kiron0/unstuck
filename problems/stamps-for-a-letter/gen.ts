function build(random: Random, n: number, price: number, most: number) {
  const stamps = new Set<number>()
  while (stamps.size < n) stamps.add(random(1, most))
  return `${n} ${price}\n${[...stamps].join(" ")}`
}

function small(random: Random) {
  const n = random(1, 5)
  return build(random, n, random(1, 30), random(n, 15))
}

function large() {
  return `50 100000\n${Array.from({ length: 50 }, (_, i) => i + 1).join(" ")}`
}

function edges(random: Random) {
  return [
    "1 1\n1",
    "1 1\n2",
    "1 100000\n100000",
    "1 100000\n3",
    "2 100000\n1 2",
    `50 1\n${Array.from({ length: 50 }, (_, i) => 50 - i).join(" ")}`,
    `50 100000\n${Array.from({ length: 50 }, (_, i) => 100000 - i).join(" ")}`,
    `50 99999\n${Array.from({ length: 50 }, (_, i) => 2 * i + 2).join(" ")}`,
    build(random, 50, 100000, 100000),
    build(random, 50, 1000, 200),
    build(random, 10, 5000, 300),
    build(random, 50, 2000, 60),
  ]
}
