function build(random: Random, k: number, places: number[]) {
  const mixed = [...new Set(places)]
  for (let i = mixed.length - 1; i > 0; i--) {
    const j = random(0, i)
    ;[mixed[i], mixed[j]] = [mixed[j], mixed[i]]
  }
  return `${mixed.length} ${Math.min(k, mixed.length)}\n${mixed.join(" ")}`
}

function list(length: number, place: (i: number) => number) {
  return Array.from({ length }, (_, i) => place(i))
}

function small(random: Random) {
  const n = random(2, 10)
  const far = random(0, 1) ? 15 : 100
  return build(random, random(2, n), [0, 1, ...list(n - 2, () => random(2, far))].map((place) => place + random(0, 1) * 200))
}

function large(random: Random) {
  return build(random, random(1000, 100000), list(200000, (i) => i * 5000 + random(0, 4999)))
}

function edges(random: Random) {
  const n = 200000
  return [
    "2 2\n1000000000 0",
    "2 2\n5 4",
    "3 3\n0 500000000 1000000000",
    build(random, n, list(n, (i) => i)),
    build(random, 2, list(n, (i) => i * 5000)),
    build(random, 1001, list(n, (i) => i * 5)),
    build(random, n / 2, list(n, (i) => i * 5000 + random(0, 4999))),
    build(random, 3, list(n, (i) => (i < n / 2 ? i : 1000000000 - i))),
    build(random, 5, list(14, () => random(0, 1000000000))),
    build(random, 14, list(14, () => random(0, 1000000000))),
    build(random, 7, list(14, (i) => i * i)),
    build(random, 6, list(14, (i) => 2 ** i)),
  ]
}
