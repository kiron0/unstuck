function build(radios: number[]) {
  return `${radios.length}\n${radios.join(" ")}`
}

function list(length: number, radio: (i: number) => number) {
  return build(Array.from({ length }, (_, i) => radio(i)))
}

function small(random: Random) {
  const channels = random(2, 6)
  return list(random(1, 12), () => (random(0, 2) ? 2 ** random(0, channels - 1) : random(1, 2 ** channels - 1)))
}

function large(random: Random) {
  return list(200000, () => 2 ** random(0, 29))
}

function edges(random: Random) {
  const n = 200000
  const top = 1000000000
  return [
    "1\n1",
    "1\n1000000000",
    "2\n1 2",
    "5\n1 2 4 4 8",
    list(n, () => top),
    list(n, () => 1),
    list(n, (i) => 2 ** (i % 30)),
    list(n, (i) => 2 ** (29 - (i % 30))),
    list(30, (i) => 2 ** i),
    list(n, () => random(1, top)),
    list(n, (i) => (i % 31 === 30 ? 536870912 + 1 : 2 ** (i % 31))),
    list(n, () => 2 ** random(0, 29) + (random(0, 3) ? 0 : 2 ** random(0, 28))),
    list(2000, () => 2 ** random(0, 14)),
  ]
}
