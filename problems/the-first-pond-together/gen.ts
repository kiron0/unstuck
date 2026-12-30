function build(random: Random, n: number, next: (i: number) => number, one: number, other: number) {
  const names = Array.from({ length: n }, (_, i) => i + 1)
  for (let i = n - 1; i > 0; i--) {
    const j = random(0, i)
    ;[names[i], names[j]] = [names[j], names[i]]
  }
  const ponds = Array<number>(n)
  names.forEach((name, i) => (ponds[name - 1] = next(i) < 0 ? 0 : names[next(i)]))
  return `${n} ${names[one]} ${names[other]}\n${ponds.join(" ")}`
}

function small(random: Random) {
  const n = random(1, 14)
  const back = random(1, 5)
  const sea = random(2, 12)
  const goals = Array.from({ length: n }, (_, i) => (i && random(1, sea) > 1 ? random(Math.max(0, i - back), i - 1) : -1))
  return build(random, n, (i) => goals[i], random(0, n - 1), random(0, n - 1))
}

function large(random: Random) {
  return build(random, 200000, (i) => i - (i % 3 === 0 && i > 100000 ? 2 : 1), 199999, 150000)
}

function edges(random: Random) {
  const n = 200000
  return [
    "1 1 1\n0",
    "2 1 2\n0 0",
    "2 1 2\n2 0",
    "2 2 1\n2 0",
    build(random, n, (i) => i - 1, n - 1, 0),
    build(random, n, (i) => i - 1, 0, n - 1),
    build(random, n, (i) => (i < 2 ? -1 : i - 2), n - 1, n - 2),
    build(random, n, (i) => (i === n - 1 ? 0 : i - 1), n - 1, n - 2),
    build(random, n, (i) => (i === n - 1 ? 0 : i - 1), n - 2, n - 1),
    build(random, 3000, (i) => (i < 1 ? -1 : i < 2000 ? i - 1 : i === 2000 ? 700 : i - 1), 1999, 2999),
    build(random, 3000, (i) => (i < 1 ? -1 : i < 2000 ? i - 1 : i === 2000 ? 700 : i - 1), 2500, 1999),
    build(random, 3000, (i) => (i < 3 ? -1 : i - 3), 2999, 2990),
    build(random, 3000, (i) => (i < 3 ? -1 : i - 3), 2999, 2998),
  ]
}
