function build(t: number, stones: number[]) {
  return `${stones.length} ${t}\n${stones.join(" ")}`
}

function row(random: Random, n: number, most: number) {
  return Array.from({ length: n }, () => random(1, most))
}

function small(random: Random) {
  const most = random(2, 14)
  return build(random(1, 2 * most), row(random, random(2, 9), most))
}

function large(random: Random) {
  return build(1, row(random, 200000, 1000000000))
}

function edges(random: Random) {
  const top = 1000000000
  return [
    build(2 * top, [top, top]),
    build(2 * top, [top, 1]),
    build(3, Array.from({ length: 200000 }, () => 1)),
    build(400001, Array.from({ length: 200000 }, (_, i) => i + 1)),
    build(399999, Array.from({ length: 200000 }, (_, i) => i + 1)),
    build(2000, row(random, 3000, 500000)),
    build(top, row(random, 3000, top)),
  ]
}
