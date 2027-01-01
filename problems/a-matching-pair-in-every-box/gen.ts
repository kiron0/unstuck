function build(gloves: number[]) {
  return `${gloves.length / 2}\n${gloves.join(" ")}`
}

function shuffle(random: Random, gloves: number[]) {
  for (let i = gloves.length - 1; i > 0; i--) {
    const other = random(0, i)
    const kind = gloves[i]
    gloves[i] = gloves[other]
    gloves[other] = kind
  }
  return gloves
}

function pairs(n: number) {
  return Array.from({ length: 2 * n }, (_, i) => (i >> 1) + 1)
}

function small(random: Random) {
  return build(shuffle(random, pairs(random(1, 5))))
}

function large(random: Random) {
  return build(shuffle(random, pairs(100000)))
}

function edges(random: Random) {
  const n = 100000
  const ring = Array.from({ length: 2 * n }, (_, i) => (((i + 1) >> 1) % n) + 1)
  const twice = Array.from({ length: 2 * n }, (_, i) => (i % n) + 1)
  const some = pairs(n)
  for (let i = 0; i < 1000; i++) {
    const a = random(0, 2 * n - 1)
    const b = random(0, 2 * n - 1)
    const kind = some[a]
    some[a] = some[b]
    some[b] = kind
  }
  return [
    "1\n1 1",
    "2\n1 2 1 2",
    "2\n1 2 2 1",
    "2\n2 2 1 1",
    "4\n1 2 3 4 1 2 3 4",
    "5\n1 2 2 3 3 4 4 5 5 1",
    build(pairs(n)),
    build(ring),
    build([...ring].reverse()),
    build(twice),
    build(some),
    build(shuffle(random, pairs(n - 1))),
  ]
}
