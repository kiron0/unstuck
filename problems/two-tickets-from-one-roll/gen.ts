function build(rolls: number[][]) {
  return `${rolls.length}\n${rolls.map((roll) => roll.join(" ")).join("\n")}`
}

function list(length: number, roll: (i: number) => number[]) {
  return Array.from({ length }, (_, i) => roll(i))
}

function roll(random: Random, top: number) {
  const a = random(1, top)
  const b = random(1, top)
  return [Math.min(a, b), Math.max(a, b)]
}

function small(random: Random) {
  const top = [4, 20, 130][random(0, 2)]
  return build(list(random(1, 6), () => roll(random, top)))
}

function large(random: Random) {
  const top = 1000000000000
  return build(
    list(100000, () => {
      if (random(0, 2) > 0) return roll(random, top)
      const low = random(1, top - 1000)
      return [low, low + random(0, 1000)]
    }),
  )
}

function edges(random: Random) {
  const top = 1000000000000
  return [
    build([[1, 1]]),
    build([[7, 8]]),
    build([[1, 2]]),
    build([[6, 7]]),
    build([[top, top]]),
    build([[1, top]]),
    build([[2 ** 39 - 1, 2 ** 39]]),
    build([[2 ** 39, top]]),
    build([[2 ** 31 - 1, 2 ** 31]]),
    build(list(39, (i) => [2 ** i, 2 ** (i + 1)])),
    build(list(39, (i) => [2 ** i, 2 ** (i + 1) - 1])),
    build(list(100, () => { const low = random(1, 999999000); return [low, low + random(0, 60)] })),
  ]
}
