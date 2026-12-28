function build(random: Random, n: number, w: number, widest: number, tallest: number) {
  const crates = Array.from({ length: n }, () => {
    const a = random(1, w)
    return `${a} ${random(a, Math.min(w, a + widest - 1))} ${random(1, tallest)}`
  })
  return `${n} ${w}\n${crates.join("\n")}`
}

function small(random: Random) {
  const w = random(1, 14)
  return build(random, random(1, 9), w, random(1, w), 9)
}

function large(random: Random) {
  return build(random, 50000, 100000, 60000, 1000000)
}

function edges(random: Random) {
  const list = (w: number, crate: (i: number) => string) => `50000 ${w}\n${Array.from({ length: 50000 }, (_, i) => crate(i)).join("\n")}`
  return [
    "1 1\n1 1 1",
    "2 3\n1 3 5\n2 2 1",
    list(1, () => "1 1 1000000"),
    list(100000, () => "1 100000 1000000"),
    list(100000, (i) => `${i + 1} ${i + 50001} 1000000`),
    list(100000, (i) => (i % 2 ? "50000 50000 1" : "1 100000 1000000")),
    list(100000, (i) => `${2 * i + 1} ${2 * i + 1} 7`),
    build(random, 50000, 99999, 99999, 1000000),
  ]
}
