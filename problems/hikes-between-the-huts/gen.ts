function shuffled(random: Random, n: number) {
  const names = Array.from({ length: n }, (_, i) => i + 1)
  for (let i = n - 1; i > 0; i--) {
    const j = random(0, i)
    const name = names[i]
    names[i] = names[j]
    names[j] = name
  }
  return names
}

function build(random: Random, n: number, m: number, parent: (i: number) => number) {
  const names = shuffled(random, n)
  const paths = Array.from({ length: n - 1 }, (_, i) => `${names[i + 1]} ${names[parent(i + 1)]}`)
  const hikes = Array.from({ length: m }, () => `${random(1, n)} ${random(1, n)}`)
  return [`${n} ${m}`, ...paths, ...hikes].join("\n")
}

function small(random: Random) {
  const back = random(1, 9)
  return build(random, random(1, 9), random(1, 7), (i) => random(Math.max(0, i - back), i - 1))
}

function large(random: Random) {
  return build(random, 100000, 100000, (i) => random(Math.max(0, i - 100), i - 1))
}

function edges(random: Random) {
  const n = 100000
  return [
    "1 1\n1 1",
    "2 3\n1 2\n1 1\n2 2\n2 1",
    build(random, n, n, (i) => i - 1),
    build(random, n, n, () => 0),
    build(random, n, n, (i) => (i - 1) >> 1),
    build(random, 1, n, () => 0),
    build(random, 900, 900, (i) => random(0, i - 1)),
    build(random, 900, 900, (i) => i - 1),
  ]
}
