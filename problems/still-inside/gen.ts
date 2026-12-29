function build(random: Random, single: number[], pairs: number[]) {
  const scans = [...single, ...pairs, ...pairs]
  for (let i = scans.length - 1; i > 0; i--) {
    const j = random(0, i)
    ;[scans[i], scans[j]] = [scans[j], scans[i]]
  }
  return `${scans.length}\n${scans.join(" ")}`
}

function pick(random: Random, count: number, most: number) {
  const badges = new Set<number>()
  while (badges.size < count) badges.add(random(1, most))
  return [...badges]
}

function small(random: Random) {
  const badges = pick(random, random(2, 7), [8, 40, 1000000000][random(0, 2)])
  return build(random, badges.slice(0, 2), badges.slice(2))
}

function large(random: Random) {
  const badges = pick(random, 100001, 1000000000)
  return build(random, badges.slice(0, 2), badges.slice(2))
}

function edges(random: Random) {
  const list = (n: number, badge: (i: number) => number) => Array.from({ length: n }, (_, i) => badge(i))
  return [
    "2\n1 2",
    "2\n1000000000 999999999",
    "2\n4 12",
    build(random, [536870912, 1], []),
    build(random, [536870912, 1000000000], [463129088, 1]),
    build(random, [2, 6], [4]),
    build(random, [1, 536870913], list(20, (i) => i + 2)),
    build(random, [1048576, 2097152], list(99999, (i) => i + 1)),
    build(random, [999999998, 1000000000], list(99999, (i) => 2 * i + 2)),
    build(random, [1000000000, 1], list(1000, (i) => i + 2)),
  ]
}
