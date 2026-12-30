function build(random: Random, n: number, k: number, share: number) {
  let away = 0
  let book = ""
  for (let i = 0; i < k; i++) {
    const goes = !away || random(1, 100) <= share
    away += goes ? 1 : -1
    book += goes ? "o" : "b"
  }
  return `${n} ${k}\n${book}`
}

function small(random: Random) {
  const n = random(1, 10) * 2 - (random(1, 10) === 1 ? 1 : 0)
  return build(random, n, random(1, Math.max(1, random(0, 1) ? n : n >> 1)), random(20, 90))
}

function large(random: Random) {
  return build(random, 1000000, random(1, 1000), 60)
}

function edges(random: Random) {
  return [
    "1 1\no",
    "2 1\no",
    "2 2\nob",
    "2 2\noo",
    "4 2\noo",
    "4 3\nooo",
    build(random, 1000000, 1, 50),
    build(random, 1000000, 500000, 100),
    build(random, 1000000, 499999, 100),
    build(random, 1000000, 1000000, 50),
    build(random, 999999, 5, 50),
    build(random, 1000000, 300000, 90),
    build(random, 1000, 100, 70),
    build(random, 1000, 1, 50),
    build(random, 1000, 499, 100),
  ]
}
