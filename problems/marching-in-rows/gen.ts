function build(n: number, size: (i: number) => number) {
  return `${n}\n${Array.from({ length: n }, (_, i) => size(i)).join(" ")}`
}

const primes = [2, 3, 5, 7, 11, 13]

function blocks(random: Random, n: number, longest: number, most: number) {
  let left = 0
  let factor = 2
  return build(n, () => {
    if (!left--) {
      left = random(0, longest)
      factor = primes[random(0, 5)] * (random(0, 1) ? primes[random(0, 5)] : 1)
    }
    return factor * random(1, Math.floor(most / factor))
  })
}

function small(random: Random) {
  if (random(0, 1)) return blocks(random, random(1, 12), 4, 200)
  const most = random(1, 40)
  return build(random(1, 12), () => random(1, most))
}

function large(random: Random) {
  return blocks(random, 200000, 5000, 1000000000000)
}

function edges(random: Random) {
  const n = 200000
  const top = 1000000000000
  return [
    "1\n1",
    `1\n${top}`,
    build(n, () => 1),
    build(n, () => top),
    build(n, (i) => (i % 2 ? 1 : 2)),
    build(n, (i) => (i === n / 2 ? 999999999989 : 963761198400)),
    build(n, () => 806515533049),
    build(n, (i) => [6, 10, 15][i % 3] * random(1, 60000000000)),
    build(n, (i) => 2 ** Math.min(39, (i % 40) + 1)),
    blocks(random, n, 50, top),
    blocks(random, 2500, 60, top),
    blocks(random, 2500, 400, 1000),
    build(2500, () => random(1, 30) * 6),
    build(2500, () => random(1, 100)),
  ]
}
