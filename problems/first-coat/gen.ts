function build(random: Random, n: number, q: number, longest: number) {
  const ways = Array.from({ length: q }, () => {
    const from = random(1, n)
    return `${from} ${Math.min(n, from + random(0, longest - 1))}`
  })
  return `${n} ${q}\n${ways.join("\n")}`
}

function small(random: Random) {
  const n = random(1, 12)
  return build(random, n, random(1, 7), random(1, n))
}

function large(random: Random) {
  return build(random, 200000, 200000, 1000)
}

function edges(random: Random) {
  const list = (way: (i: number) => string) => `200000 200000\n${Array.from({ length: 200000 }, (_, i) => way(i + 1)).join("\n")}`
  return [
    "1 1\n1 1",
    "2 1\n2 2",
    "3 3\n2 2\n1 3\n1 3",
    "4 2\n1 4\n1 4",
    list(() => "1 200000"),
    list((i) => `${200001 - i} 200000`),
    list((i) => `1 ${i}`),
    list((i) => `${i} ${i}`),
    list((i) => (i <= 100000 ? `${2 * i} ${2 * i}` : "1 200000")),
    list((i) => `${Math.max(1, 100001 - i)} ${Math.min(200000, 100000 + i)}`),
    build(random, 200000, 200000, 200000),
    build(random, 200000, 200000, 2),
  ]
}
