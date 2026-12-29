function build(random: Random, n: number, front: (i: number) => number, mix = true) {
  const names = Array.from({ length: n }, (_, i) => i + 1)
  for (let i = n - 1; mix && i > 0; i--) {
    const j = random(0, i)
    ;[names[i], names[j]] = [names[j], names[i]]
  }
  const paths = Array.from({ length: n - 1 }, (_, i) => {
    const pair = [names[i + 1], names[front(i + 1)]]
    return (mix && random(0, 1) ? pair.reverse() : pair).join(" ")
  })
  return [n, ...paths].join("\n")
}

function small(random: Random) {
  const back = random(1, 9)
  return build(random, random(1, 10), (i) => random(Math.max(0, i - back), i - 1))
}

function large(random: Random) {
  return build(random, 200000, (i) => random(Math.max(0, i - 50), i - 1))
}

function edges(random: Random) {
  const n = 200000
  return [
    "1",
    "2\n1 2",
    "4\n2 1\n1 3\n3 4",
    build(random, n, (i) => i - 1, false),
    build(random, n - 1, (i) => i - 1),
    build(random, n, () => 0),
    build(random, n, (i) => (i < n / 2 ? i - 1 : i - n / 2)),
    build(random, n, (i) => (i - 1) >> 1),
    build(random, n, (i) => random(0, i - 1)),
    build(random, n, (i) => Math.max(0, i - 3)),
    build(random, 1500, (i) => random(0, i - 1)),
    build(random, 1500, (i) => random(Math.max(0, i - 4), i - 1)),
    build(random, 1500, (i) => (i - 1) >> 1),
  ]
}
