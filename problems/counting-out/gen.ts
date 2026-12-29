function build(random: Random, n: number, most: number) {
  return `${n} ${random(1, n)}\n${Array.from({ length: n }, () => random(1, most)).join(" ")}`
}

function small(random: Random) {
  return build(random, random(1, 10), [2, 6, 30, 1000000000][random(0, 3)])
}

function large(random: Random) {
  return build(random, 200000, 1000000000)
}

function edges(random: Random) {
  const all = (n: number, start: number, card: (i: number) => number) => `${n} ${start}\n${Array.from({ length: n }, (_, i) => card(i)).join(" ")}`
  return [
    "1 1\n1",
    "1 1\n1000000000",
    "2 2\n1000000000 1",
    "3 1\n3 3 3",
    "4 4\n4 4 4 4",
    all(200000, 1, () => 1),
    all(200000, 200000, () => 1),
    all(200000, 1, () => 1000000000),
    all(200000, 100000, () => 100000),
    all(199999, 1, (i) => 199999 - i),
    all(131072, 131072, () => 2),
    all(131071, 1, () => 65536),
    build(random, 3000, 1000000000),
    build(random, 200000, 10),
  ]
}
