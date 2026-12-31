function primes(most: number) {
  const crossed = new Uint8Array(most + 1)
  const found: number[] = []
  for (let i = 2; i <= most; i++) {
    if (crossed[i]) continue
    found.push(i)
    for (let j = i * i; j <= most; j += i) crossed[j] = 1
  }
  return found
}

function pick(random: Random, from: number[], m: number, power: () => number) {
  const list = [...from]
  for (let i = 0; i < m; i++) {
    const j = random(i, list.length - 1)
    ;[list[i], list[j]] = [list[j], list[i]]
  }
  return [m, ...list.slice(0, m).map((prime) => `${prime} ${power()}`)].join("\n")
}

function small(random: Random) {
  const most = [12, 100, 5000][random(0, 2)]
  return pick(random, primes(most), random(1, 4), () => random(1, 9))
}

function large(random: Random) {
  return pick(random, primes(1000000), 70000, () => random(1, 1000000))
}

function edges(random: Random) {
  const all = primes(1000000)
  return [
    "1\n2 1",
    "1\n2 1000000",
    "1\n999983 1000000",
    "1\n2 999999",
    "2\n3 1000\n2 1001",
    "2\n2 999999\n999983 1",
    pick(random, all, 70000, () => 1000000),
    pick(random, all, 70000, () => 1),
    pick(random, all.slice(-70000), 70000, () => random(999900, 1000000)),
    pick(random, all, 20, () => 1),
    pick(random, all, 3, () => random(90, 120)),
  ]
}
