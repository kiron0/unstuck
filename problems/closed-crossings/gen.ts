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
