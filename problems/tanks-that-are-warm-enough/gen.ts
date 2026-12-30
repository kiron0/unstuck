function day(random: Random, n: number, q: number, most: number, sets: number) {
  const events = Array.from({ length: q }, (_, i) => {
    if (i < q - 1 && random(1, 100) <= sets) return `set ${random(1, n)} ${random(1, most)}`
    const a = random(1, most)
    const b = random(1, most)
    return `ask ${Math.min(a, b)} ${Math.max(a, b)}`
  })
  return [`${n} ${q}`, Array.from({ length: n }, () => random(1, most)).join(" "), ...events].join("\n")
}

function small(random: Random) {
  return day(random, random(1, 7), random(1, 9), random(1, 12), 45)
}

function large(random: Random) {
  return day(random, 100000, 100000, 1000000000, 50)
}

function edges(random: Random) {
  const n = 100000
  return [
    "1 1\n1000000000\nask 1000000000 1000000000",
    "1 1\n1\nask 2 1000000000",
    day(random, n, n, 1, 50),
    day(random, n, n, 1000000000, 100),
    day(random, 1, n, 5, 50),
    [`${n} ${n}`, Array.from({ length: n }, (_, i) => i + 1).join(" "), ...Array.from({ length: n }, (_, i) => `ask ${(i >> 1) + 1} ${n - (i >> 1)}`)].join("\n"),
    day(random, 1000, 1000, 400, 50),
  ]
}
