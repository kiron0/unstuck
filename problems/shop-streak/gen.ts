function build(random: Random, n: number, q: number, top: number) {
  const days = Array.from({ length: n }, () => random(-top, top))
  const changes = Array.from({ length: q }, () => `${random(1, n)} ${random(-top, top)}`)
  return `${n} ${q}\n${days.join(" ")}\n${changes.join("\n")}`
}

function small(random: Random) {
  return build(random, random(1, 9), random(1, 5), 9)
}

function large(random: Random) {
  return build(random, 50000, 50000, 1000000)
}

function edges() {
  const list = (n: number, day: (i: number) => number, change: (i: number) => string) =>
    `${n} 50000\n${Array.from({ length: n }, (_, i) => day(i)).join(" ")}\n${Array.from({ length: 50000 }, (_, i) => change(i)).join("\n")}`
  return [
    "1 1\n-1000000\n1 -5",
    "2 2\n0 0\n1 -1\n2 -1",
    "3 1\n-1 -1 -1\n3 -2",
    list(50000, () => 1000000, (i) => `${i + 1} 1000000`),
    list(50000, () => -1000000, (i) => `${i + 1} -999999`),
    list(32769, (i) => (i % 2 ? 1000000 : -999999), (i) => `32769 ${i % 2 ? 1000000 : -1000000}`),
    list(32768, () => 1, (i) => `16384 ${i % 2 ? 1 : -40000}`),
    list(1, () => 0, (i) => `1 ${i - 25000}`),
  ]
}
