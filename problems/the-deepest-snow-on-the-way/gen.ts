function build(random: Random, n: number, q: number, near: (i: number) => number, depth: () => number, share = 2) {
  const names = Array.from({ length: n }, (_, i) => i + 1)
  for (let i = n - 1; i > 0; i--) {
    const j = random(0, i)
    ;[names[i], names[j]] = [names[j], names[i]]
  }
  const trails = names.slice(1).map((name, i) => {
    const pair = [name, names[near(i + 1)]]
    return (random(0, 1) ? pair : pair.reverse()).join(" ")
  })
  const events = Array.from({ length: q }, (_, i) =>
    i === q - 1 || random(1, share) > 1 ? `2 ${random(1, n)} ${random(1, n)}` : `1 ${random(1, n)} ${depth()}`,
  )
  return [`${n} ${q}`, names.map(depth).join(" "), ...trails, ...events].join("\n")
}

function small(random: Random) {
  const most = random(0, 1) ? 4 : 1000
  const back = random(1, 10)
  return build(random, random(1, 12), random(1, 10), (i) => random(Math.max(0, i - back), i - 1), () => random(0, most))
}

function large(random: Random) {
  return build(random, 100000, 100000, (i) => random(0, i - 1), () => random(0, 1000000000))
}

function edges(random: Random) {
  const n = 100000
  const any = () => random(0, 1000000000)
  return [
    "1 1\n0\n2 1 1",
    "2 3\n5 9\n2 1\n2 1 2\n1 2 0\n2 2 1",
    build(random, n, n, (i) => i - 1, any),
    build(random, n, n, () => 0, any),
    build(random, n, n, (i) => (i - 1) >> 1, any, 10),
    build(random, n, n, (i) => (i < n / 2 ? i - 1 : i - n / 2), any, 10),
    build(random, 900, 900, (i) => i - 1, any),
    build(random, 900, 900, (i) => (i - 1) >> 1, any),
    build(random, 900, 900, (i) => random(Math.max(0, i - 5), i - 1), any),
    build(random, 900, 900, (i) => random(0, i - 1), any, 3),
    build(random, 900, 900, (i) => (i < 450 ? i - 1 : i - 450), () => random(0, 9)),
  ]
}
