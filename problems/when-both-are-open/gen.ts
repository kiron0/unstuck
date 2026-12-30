function list(random: Random, n: number, long: number, pause: number) {
  let now = random(0, pause)
  return Array.from({ length: n }, () => {
    const start = now
    const end = start + random(1, long)
    now = end + random(1, pause)
    return [start, end]
  })
}

function build(library: number[][], cafe: number[][]) {
  return [`${library.length} ${cafe.length}`, ...[...library, ...cafe].map((time) => time.join(" "))].join("\n")
}

function small(random: Random) {
  return build(list(random, random(1, 6), random(1, 12), random(1, 5)), list(random, random(1, 6), random(1, 12), random(1, 5)))
}

function large(random: Random) {
  return build(list(random, 100000, 5000, 4990), list(random, 100000, 5000, 4990))
}

function edges(random: Random) {
  const steps = Array.from({ length: 100000 }, (_, i) => [2 * i, 2 * i + 1])
  return [
    build([[0, 1]], [[1, 2]]),
    build([[0, 1000000000]], [[0, 1000000000]]),
    build([[0, 1000000000]], steps),
    build(steps, [[0, 1000000000]]),
    build(steps, steps.map(([a, b]) => [a + 1, b + 1])),
    build(list(random, 900, 40, 5), list(random, 900, 5, 40)),
  ]
}
