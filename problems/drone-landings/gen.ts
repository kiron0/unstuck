type Point = number[]

const turn = ([ax, ay]: Point, [bx, by]: Point, [cx, cy]: Point) => Math.sign((bx - ax) * (cy - ay) - (by - ay) * (cx - ax))

function holds([ax, ay]: Point, [bx, by]: Point, [x, y]: Point) {
  return Math.min(ax, bx) <= x && x <= Math.max(ax, bx) && Math.min(ay, by) <= y && y <= Math.max(ay, by)
}

function touch(a: Point, b: Point, c: Point, d: Point) {
  const turns = [turn(a, b, c), turn(a, b, d), turn(c, d, a), turn(c, d, b)]
  if (turns[0] !== turns[1] && turns[2] !== turns[3]) return true
  return (!turns[0] && holds(a, b, c)) || (!turns[1] && holds(a, b, d)) || (!turns[2] && holds(c, d, a)) || (!turns[3] && holds(c, d, b))
}

function closed(corners: Point[]) {
  const n = corners.length
  return corners.every((corner, i) => {
    const [next, after] = [corners[(i + 1) % n], corners[(i + 2) % n]]
    if (turn(corner, next, after) === 0 && (holds(corner, next, after) || holds(next, after, corner))) return false
    return corners.every((other, j) => {
      const apart = Math.min((j - i + n) % n, (i - j + n) % n)
      return apart < 2 || !touch(corner, next, other, corners[(j + 1) % n])
    })
  })
}

function build(corners: Point[], drones: Point[]) {
  const all = [...corners, ...drones].map((point) => point.join(" "))
  return `${corners.length} ${drones.length}\n${all.join("\n")}`
}

function island(random: Random, n: number, most: number) {
  for (let round = 0; round < 200; round++) {
    const corners = Array.from({ length: n }, () => [random(-most, most), random(-most, most)])
    if (closed(corners)) return corners
  }
  return [[-most, 0], [most, -1], [0, most]]
}

function comb(random: Random, n: number, most: number, flipped = false) {
  const top = Math.floor(n / 2)
  const step = Math.floor((2 * most) / n)
  const upper = Array.from({ length: top }, (_, i) => [-most + step * (i + 1), random(1, most)])
  const lower = Array.from({ length: n - top }, (_, i) => [-most + step * (i + 1), -random(1, most)])
  const corners = [...upper, ...lower.reverse()]
  return flipped ? corners.map(([x, y]) => [y, x]) : corners
}

function small(random: Random) {
  const most = random(2, 5)
  const corners = random(0, 2) ? island(random, random(3, 7), most) : comb(random, random(4, 2 * most), most, random(0, 1) === 1)
  return build(corners, Array.from({ length: random(1, 12) }, () => [random(-most, most), random(-most, most)]))
}

function large(random: Random) {
  const M = 10000000
  return build(comb(random, 1000, M), Array.from({ length: 1000 }, () => [random(-M, M), random(-M, M)]))
}

function edges(random: Random) {
  const M = 10000000
  const spread = (most: number, amount = 1000) => Array.from({ length: amount }, () => [random(-most, most), random(-most, most)])
  const wide = comb(random, 1000, M, true)
  const stairs = [...Array.from({ length: 998 }, (_, i) => [(i + 1) >> 1, i >> 1]), [499, 500], [0, 500]]
  return [
    "3 4\n0 0\n2 0\n0 2\n1 1\n0 0\n3 0\n-1 0",
    "4 3\n0 -2\n2 0\n0 2\n-2 0\n0 0\n-3 0\n1 0",
    "8 3\n0 0\n6 0\n6 4\n4 4\n4 2\n2 2\n2 4\n0 4\n1 2\n3 2\n-1 2",
    build([[-M, -M], [M, -M], [M, M], [-M, M]], [[0, 0], [M, M], [M, 0], [-M, M - 1], [1 - M, M - 1]]),
    build([[-M, -M], [M, M], [M - 1, M]], [[0, 0], [0, 1], [1, 0], [M - 1, M - 1], [M, M]]),
    build(wide, spread(M)),
    build(wide, wide),
    build(stairs, Array.from({ length: 1000 }, () => [random(0, 500), random(0, 500)])),
    build(comb(random, 40, 100), spread(100)),
    build(comb(random, 60, 60, true), spread(60)),
  ]
}
