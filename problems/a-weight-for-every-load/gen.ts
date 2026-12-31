function stand(random: Random, n: number, most: number, low: number, high: number) {
  return `${n} ${most}\n${Array.from({ length: n }, () => random(low, high)).join(" ")}`
}

function small(random: Random) {
  return stand(random, random(1, 6), random(1, 18), random(1, 4), random(4, 12))
}

function large(random: Random) {
  return stand(random, 200000, 1000000000000000, random(1, 100000), 1000000000)
}

function edges(random: Random) {
  const top = 1000000000000000
  const row = (n: number, most: number, weight: (i: number) => number) => `${n} ${most}\n${Array.from({ length: n }, (_, i) => weight(i)).join(" ")}`
  return [
    "1 1\n1",
    "1 1\n2",
    "1 1000000000000000\n1",
    row(30, top, (i) => 2 ** (29 - i)),
    row(29, top, (i) => 2 ** (i + 1)),
    row(200000, top, () => 1000000000),
    row(200000, 200000, () => 1),
    row(200000, 200001, () => 1),
    row(200000, top, (i) => i + 2),
    stand(random, 3000, 20, 2, 5000),
    stand(random, 3000, 20, 9, 30),
    row(3, 25, (i) => [6, 13, 13][i]),
  ]
}
