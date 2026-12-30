function show(random: Random, n: number, q: number, most: number, start: number) {
  const slides = Array.from({ length: n }, () => random(start, most))
  const questions = Array.from({ length: q }, () => `${random(0, most)} ${random(0, most)}`)
  return [`${n} ${q}`, slides.join(" "), ...questions].join("\n")
}

function small(random: Random) {
  const most = random(1, 5) === 1 ? 1000000000 : random(1, 20)
  return show(random, random(1, 7), random(1, 6), most, 0)
}

function large(random: Random) {
  return show(random, 100000, 100000, 1000000000, 0)
}

function edges(random: Random) {
  const n = 100000
  const all = 1000000000
  const rows = Array.from({ length: n }, (_, i) => i)
  return [
    "1 1\n0\n0 0",
    `1 2\n${all}\n0 ${all}\n${all} ${all - 1}`,
    [`${n} ${n}`, rows.join(" "), ...rows.map((i) => `${n - i} ${i}`)].join("\n"),
    [`${n} ${n}`, rows.map(() => all).join(" "), ...rows.map((i) => `${i} ${all}`)].join("\n"),
    [`${n} ${n}`, rows.map((i) => i * 10000).join(" "), ...rows.map((i) => `${(i * 7919) % all} ${i * 10000}`)].join("\n"),
    show(random, n, n, all, all - 1000),
    show(random, 2000, 2000, 1000, 0),
    show(random, 2000, 2000, all, 0),
  ]
}
