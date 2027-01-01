function divisor(a: number, b: number): number {
  return b === 0 ? a : divisor(b, a % b)
}

function build(towers: number[][]) {
  const seen = new Set<string>()
  const kept = towers.filter(([x, y]) => {
    if (x === 0 && y === 0) return false
    const shared = divisor(Math.abs(x), Math.abs(y))
    const key = `${x / shared} ${y / shared}`
    return seen.has(key) ? false : seen.add(key)
  })
  return [kept.length, ...kept.map((tower) => tower.join(" "))].join("\n")
}

function list(length: number, tower: (i: number) => number[]) {
  return Array.from({ length }, (_, i) => tower(i))
}

function mixed(random: Random, towers: number[][]) {
  for (let i = towers.length - 1; i > 0; i--) {
    const j = random(0, i)
    ;[towers[i], towers[j]] = [towers[j], towers[i]]
  }
  return towers
}

function small(random: Random) {
  const most = [2, 6, 40][random(0, 2)]
  return build([[random(-most, -1), random(-most, most)], [random(1, most), random(-most, most)], ...list(random(0, 8), () => [random(-most, most), random(-most, most)])])
}

function large(random: Random) {
  return build(list(100000, () => [random(-1000, 1000), random(-1000, 1000)]))
}

function edges(random: Random) {
  const top = 1000
  const border = [
    ...list(2 * top, (i) => [top, i - top]),
    ...list(2 * top, (i) => [top - i, top]),
    ...list(2 * top, (i) => [-top, top - i]),
    ...list(2 * top, (i) => [i - top, -top]),
  ]
  return [
    "2\n1 0\n-1 0",
    "2\n0 -5\n0 7",
    "2\n1000 999\n999 998",
    "4\n1 0\n0 1\n-1 0\n0 -1",
    "4\n0 -1\n-1 0\n0 1\n1 0",
    "3\n10 1\n-5 5\n10 -1",
    "3\n-10 1\n5 5\n-10 -1",
    build(mixed(random, border)),
    build(list(100000, () => [random(-top, top), random(1, top)])),
    build(list(100000, () => [random(900, top), random(-top, top)])),
    build(mixed(random, list(1999, (i) => [top, i - 999]))),
    build(list(1400, () => [random(-top, top), random(-top, top)])),
    build(list(1000, () => [random(-20, 20), random(-20, 20)])),
  ]
}
