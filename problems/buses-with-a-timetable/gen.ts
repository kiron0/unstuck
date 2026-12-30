function network(random: Random, n: number, m: number, most: number, single: number) {
  const lines = Array.from({ length: m }, () => {
    const a = random(1, n)
    const b = ((a - 1 + random(1, n - 1)) % n) + 1
    return [a, b, random(0, most), random(1, 100) <= single ? 0 : random(1, Math.max(1, most)), random(0, most)].join(" ")
  })
  return [`${n} ${m}`, ...lines].join("\n")
}

function small(random: Random) {
  return network(random, random(2, 7), random(1, 14), random(1, 12), random(0, 40))
}

function large(random: Random) {
  return network(random, 50000, 100000, 1000, 1)
}

function edges(random: Random) {
  const n = 50000
  const chain = (line: (i: number) => string) => [`${n} ${n - 1}`, ...Array.from({ length: n - 1 }, (_, i) => `${i + 1} ${i + 2} ${line(i)}`)].join("\n")
  return [
    "2 1\n2 1 0 1 1",
    "2 1\n1 2 0 0 0",
    chain(() => "0 1000 1"),
    chain(() => "1000 1000 1000"),
    chain(() => "0 0 0"),
    network(random, 300, 100000, 1000, 10),
    network(random, 200, 1500, 1000, 20),
    network(random, 30, 200, 1000, 0),
  ]
}
