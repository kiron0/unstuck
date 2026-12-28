function build(random: Random, n: number, day: number, longest: number) {
  const bands = Array.from({ length: n }, () => {
    const from = random(1, day)
    return `${from} ${Math.min(day, from + random(0, longest - 1))}`
  })
  return `${n}\n${bands.join("\n")}`
}

function small(random: Random) {
  return build(random, random(1, 9), random(1, 20), random(1, 9))
}

function large(random: Random) {
  return build(random, 200000, 1000000000, 300000000)
}

function edges(random: Random) {
  const list = (band: (i: number) => string) => `200000\n${Array.from({ length: 200000 }, (_, i) => band(i + 1)).join("\n")}`
  return [
    "1\n1 1",
    "2\n1 1000000000\n1000000000 1000000000",
    "2\n1 5\n5 6",
    "2\n5 6\n1 4",
    "4\n1 9\n1 3\n1 3\n4 5",
    list(() => "1 1000000000"),
    list(() => "7 7"),
    list((i) => `${i} ${i}`),
    list((i) => `${i} ${i + 1}`),
    list((i) => `${200001 - i} 1000000000`),
    list((i) => (i <= 100000 ? `${i} ${200001 - i}` : `${i + 200000} 1000000000`)),
    build(random, 200000, 1000, 1000),
  ]
}
