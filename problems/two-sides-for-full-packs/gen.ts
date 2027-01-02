function build(k: number, planks: number[]) {
  return `${planks.length} ${k}\n${planks.join(" ")}`
}

function list(length: number, plank: (i: number) => number) {
  return Array.from({ length }, (_, i) => plank(i))
}

function small(random: Random) {
  const top = random(1, 40)
  return build(random(1, 36), list(random(1, 12), () => random(1, top)))
}

function large(random: Random) {
  const k = 735134400
  const primes = [2, 2, 2, 2, 2, 2, 3, 3, 3, 5, 5, 7, 11, 13, 17]
  return build(k, list(200000, () => {
    let plank = 1
    for (const prime of primes) if (random(0, 1) && plank * prime <= 1000000000) plank *= prime
    return plank
  }))
}

function edges(random: Random) {
  const n = 200000
  const top = 1000000000
  return [
    build(1, [5]),
    build(6, [6, 6]),
    build(6, [6, 1]),
    build(4, [2, 2, 2]),
    build(top, [top, 1, 10 ** 5, 10 ** 4]),
    build(1, list(n, (i) => i + 1)),
    build(2, list(n, (i) => i + 1)),
    build(720720, list(n, (i) => i + 1)),
    build(999999937, list(n, (i) => (i % 2 ? 999999937 : top))),
    build(2 ** 29, list(n, (i) => 2 ** (i % 30))),
    build(735134400, list(n, () => random(1, top))),
    build(6, list(n, () => 1)),
    build(360, list(1400, () => random(1, 2000))),
    build(900000000, list(1400, () => 2 ** random(0, 8) * 3 ** random(0, 3) * 5 ** random(0, 4))),
  ]
}
