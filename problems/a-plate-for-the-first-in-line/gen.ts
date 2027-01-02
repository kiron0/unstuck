function build(n: number, plates: number[][]) {
  return `${n} ${plates.length}\n${plates.map((plate) => plate.join(" ")).join("\n")}`
}

function evening(random: Random, m: number, gap: number, most: number, pause: number) {
  let time = 0
  return Array.from({ length: m }, () => {
    time += random(1, gap)
    return [time, random(1, most), random(1, pause)]
  })
}

function small(random: Random) {
  return build(random(1, 6), evening(random, random(1, 15), random(1, 4), 9, random(1, 15)))
}

function large(random: Random) {
  const n = random(1, 200000)
  return build(n, evening(random, 200000, 5000, 1000000000, random(0, 1) ? 1000000000 : 3000 * n))
}

function edges(random: Random) {
  const top = 1000000000
  const n = 200000
  const list = (plate: (i: number) => number[]) => Array.from({ length: n }, (_, i) => plate(i))
  return [
    build(1, [[1, 1, 1]]),
    build(1, [[1, 5, 4], [5, 7, 1]]),
    build(1, [[1, 5, 4], [4, 7, 1]]),
    build(3, [[1, 1, 5], [2, 2, 4], [6, 3, 1], [7, 4, 1]]),
    build(1, [[top, top, top]]),
    build(n, [[1, 1, 1]]),
    build(1, list((i) => [i + 1, top, 1])),
    build(1, list((i) => [i + 1, top, 2])),
    build(n, list((i) => [i + 1, top, top])),
    build(n, list((i) => [i + 1, i + 1, n - i])),
    build(100000, list((i) => [i + 1, 1, 100000])),
    build(2000, evening(random, 2000, 3, 50, 9000)),
  ]
}
