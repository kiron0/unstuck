function build(random: Random, n: number, w: number, longest: number, day: number) {
  const stalls = Array.from({ length: n }, () => {
    const open = random(0, day - longest)
    return `${open} ${random(open + w, open + longest)}`
  })
  return `${n} ${w}\n${stalls.join("\n")}`
}

function small(random: Random) {
  const w = random(1, 3)
  return build(random, random(1, 8), w, random(w, 12), 25)
}

function large(random: Random) {
  return build(random, 200000, 100, 100000, 1000000000)
}

function edges() {
  const list = (w: number, stall: (i: number) => string) => `200000 ${w}\n${Array.from({ length: 200000 }, (_, i) => stall(i)).join("\n")}`
  return [
    "1 1\n0 1",
    "1 1\n0 1000000000",
    "2 1\n0 1\n0 1",
    "2 1\n0 1\n1 2",
    "2 2\n0 4\n2 6",
    "2 2\n0 4\n3 6",
    list(1000000, () => "0 1000000000"),
    list(1, (i) => `${i} ${i + 1}`),
    list(1, (i) => `${2 * (200000 - i)} ${2 * (200000 - i) + 1}`),
    list(1, (i) => `${i} ${1000000000 - i}`),
  ]
}
