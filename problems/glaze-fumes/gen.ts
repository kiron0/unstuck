function build(k: number, glazes: number[]) {
  return `${glazes.length} ${k}\n${glazes.join(" ")}`
}

function small(random: Random) {
  const kinds = random(1, 4)
  return build(random(0, 4), Array.from({ length: random(1, 7) }, () => random(1, kinds)))
}

function large(random: Random) {
  return build(200000, Array.from({ length: 200000 }, () => random(1, 1000000000)))
}

function edges(random: Random) {
  const list = (length: number, glaze: (i: number) => number) => Array.from({ length }, (_, i) => glaze(i))
  return [
    "1 0\n1",
    "1 200000\n1000000000",
    "4 0\n7 7 7 7",
    "4 1\n1 1 2 2",
    "6 2\n1 1 2 2 3 3",
    "7 6\n1 1 1 1 1 1 1",
    build(200000, list(200000, () => 1000000000)),
    build(200000, list(200000, (i) => i + 1)),
    build(200000, list(200000, (i) => (i % 2) + 1)),
    build(1, list(200000, (i) => (i < 100001 ? 5 : i))),
    build(3, list(200000, () => random(1, 4))),
  ]
}
