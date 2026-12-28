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
