function build(least: number, most: number, places: string) {
  return `${places.length} ${least} ${most}\n${places}`
}

function river(random: Random, n: number, free: number) {
  return Array.from({ length: n }, (_, i) => (i === 0 || random(1, 100) <= free ? "." : "#")).join("")
}

function small(random: Random) {
  const n = random(2, 20)
  const least = random(1, Math.min(5, n - 1))
  const most = random(least, Math.min(least + 3, n - 1))
  return build(least, most, river(random, n, random(30, 95)))
}

function large(random: Random) {
  return build(random(2, 20), random(30, 60), river(random, 200000, 30))
}

function edges(random: Random) {
  const n = 200000
  return [
    build(1, 1, ".."),
    build(1, 1, ".#"),
    build(2, 2, "....."),
    build(3, 4, ".........."),
    build(1, 2, ".#.#.##..."),
    build(1, 1, ".".repeat(n)),
    build(1, n - 1, ".".repeat(n)),
    build(n - 1, n - 1, ".".repeat(n)),
    build(1, n - 1, `.${"#".repeat(n - 1)}`),
    build(n / 2, n - 1, ".".repeat(n)),
    build(7, 7, ".######".repeat(28571)),
    build(1, 2, ".#".repeat(n / 2)),
    build(3, 9, river(random, n, 60)),
    build(1000, 1010, river(random, n, 50)),
  ]
}
