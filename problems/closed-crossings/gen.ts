function build(random: Random, h: number, w: number, n: number) {
  const closed = new Set<string>()
  while (closed.size < n) {
    const [r, c] = [random(1, h), random(1, w)]
    if (r + c > 2 && r + c < h + w) closed.add(`${r} ${c}`)
  }
  return `${h} ${w} ${n}\n${[...closed].join("\n")}`
}

function small(random: Random) {
  const [h, w] = [random(2, 6), random(2, 6)]
  return build(random, h, w, random(1, Math.min(5, h * w - 2)))
}

function large(random: Random) {
  return build(random, 100000, 100000, 1000)
}

function edges(random: Random) {
  const list = (h: number, w: number, place: (i: number) => string) => `${h} ${w} 1000\n${Array.from({ length: 1000 }, (_, i) => place(i)).join("\n")}`
  return [
    "2 2 1\n1 2",
    "2 2 2\n1 2\n2 1",
    "2 100000 1\n1 100000",
    list(100000, 100000, (i) => `100000 ${99999 - i}`),
    list(100000, 100000, (i) => `${50000 - i} 1`),
    list(100000, 100000, (i) => `${99 * (i + 1)} ${99 * (i + 1)}`),
    list(1002, 2, (i) => `${1001 - i} 2`),
    build(random, 40, 40, 1000),
  ]
}
