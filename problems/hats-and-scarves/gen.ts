function build(k: number, hats: number[], scarves: number[]) {
  return `${k} ${hats.length} ${scarves.length}\n${hats.join(" ")}\n${scarves.join(" ")}`
}

function list(length: number, price: (i: number) => number) {
  return Array.from({ length }, (_, i) => price(i))
}

function small(random: Random) {
  const k = random(1, 9)
  return build(k, list(random(1, 7), () => random(1, k)), list(random(1, 7), () => random(1, k)))
}

function large(random: Random) {
  return build(100000, list(200000, () => random(1, 100000)), list(200000, () => random(1, 100000)))
}

function edges(random: Random) {
  const n = 200000
  const k = 100000
  return [
    build(1, [1], [1]),
    build(1, list(n, () => 1), list(n, () => 1)),
    build(k, list(n, () => k), list(n, () => k)),
    build(k, list(n, () => 1), list(n, () => k)),
    build(k, list(n, (i) => (i % 2 ? 1 : k)), list(n, (i) => (i % 3 ? k : 1))),
    build(65536, list(n, () => random(65000, 65536)), list(n, () => random(65000, 65536))),
    build(32768, list(n, () => 32768), list(n, (i) => (i % 32768) + 1)),
    build(k, list(n, (i) => (i % k) + 1), list(n, (i) => (i % k) + 1)),
    build(1024, list(3000, () => random(1, 1024)), list(3000, () => random(1, 1024))),
  ]
}
