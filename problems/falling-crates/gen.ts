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
