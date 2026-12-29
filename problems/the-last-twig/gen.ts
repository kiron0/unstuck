function build(random: Random, n: number, near: (i: number) => number) {
  const names = Array.from({ length: n }, (_, i) => i + 1)
  for (let i = n - 1; i > 1; i--) {
    const j = random(1, i)
    ;[names[i], names[j]] = [names[j], names[i]]
  }
  const lines = names.slice(1).map((name, i) => {
    const pair = [name, names[near(i + 1)]]
    return (random(0, 1) ? pair : pair.reverse()).join(" ")
  })
  return [n, ...lines].join("\n")
}

function small(random: Random) {
  const back = random(1, 10)
  return build(random, random(1, 11), (i) => random(Math.max(0, i - back), i - 1))
}

function large(random: Random) {
  return build(random, 100000, (i) => random(0, i - 1))
}

function edges(random: Random) {
  const n = 100000
  return [
    "1",
    "2\n2 1",
    build(random, n, (i) => i - 1),
    build(random, n, () => 0),
    build(random, n - 1, () => 0),
    build(random, n, (i) => (i - 1) >> 1),
    build(random, n, (i) => Math.max(0, i - 2)),
    build(random, n, (i) => Math.max(0, i - 300)),
    build(random, n, (i) => random(Math.max(0, i - 5), i - 1)),
    build(random, 13, (i) => random(0, i - 1)),
    build(random, 13, (i) => Math.max(0, i - 3)),
    build(random, 13, (i) => random(Math.max(0, i - 4), i - 1)),
  ]
}
