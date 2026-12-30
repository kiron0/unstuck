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

function build(random: Random, n: number, parent: (i: number) => number) {
  const names = shuffled(random, n)
  const paths = Array.from({ length: n - 1 }, (_, i) => {
    const pair = [names[i + 1], names[parent(i + 1)]]
    return (random(0, 1) ? pair : pair.reverse()).join(" ")
  })
  return [n, ...paths].join("\n")
}

function small(random: Random) {
  const back = random(1, 14)
  return build(random, random(1, 14), (i) => random(Math.max(0, i - back), i - 1))
}

function large(random: Random) {
  return build(random, 200000, (i) => random(Math.max(0, i - 50), i - 1))
}

function edges(random: Random) {
  return [
    "1",
    "2\n2 1",
    build(random, 200000, (i) => i - 1),
    build(random, 199999, (i) => i - 1),
    build(random, 200000, () => 0),
    build(random, 200000, (i) => (i < 100000 ? i - 1 : random(0, 99999))),
    build(random, 800, (i) => random(0, i - 1)),
    build(random, 900, (i) => (i - 1) >> 1),
  ]
}
