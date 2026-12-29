function build(random: Random, n: number, corridors: number[][]) {
  for (let i = corridors.length - 1; i > 0; i--) {
    const j = random(0, i)
    ;[corridors[i], corridors[j]] = [corridors[j], corridors[i]]
  }
  return `${n} ${corridors.length}\n${corridors.map((corridor) => corridor.join(" ")).join("\n")}`
}

function walk(random: Random, n: number, m: number, start = 1) {
  const corridors: number[][] = []
  let room = start
  while (corridors.length < m) {
    const next = random(1, n)
    if (next === room) continue
    corridors.push([room, next])
    room = next
  }
  return corridors
}

function small(random: Random) {
  const n = random(2, 6)
  const kind = random(0, 7)
  if (kind === 0) return build(random, n, Array.from({ length: random(1, 5) }, () => walk(random, n, 1, random(1, n))[0]))
  if (kind === 1) return build(random, n + 2, [...walk(random, n, random(1, 5)), [n + 1, n + 2], [n + 2, n + 1]])
  return build(random, n, walk(random, n, random(1, 9), kind === 2 ? random(1, n) : 1))
}

function large(random: Random) {
  return build(random, 100000, walk(random, 100000, 200000))
}

function edges(random: Random) {
  const list = (length: number, corridor: (i: number) => number[]) => Array.from({ length }, (_, i) => corridor(i))
  return [
    "2 1\n1 2",
    "2 1\n2 1",
    "2 2\n1 2\n1 2",
    "2 3\n1 2\n2 1\n1 2",
    "3 2\n2 3\n3 2",
    "4 4\n1 2\n2 1\n3 4\n4 3",
    "4 3\n1 2\n3 4\n4 3",
    build(random, 100000, list(99999, (i) => [i + 1, i + 2])),
    build(random, 100000, list(199998, (i) => (i % 2 ? [(i >> 1) + 2, 1] : [1, (i >> 1) + 2]))),
    build(random, 2, list(200000, (i) => (i % 2 ? [2, 1] : [1, 2]))),
    build(random, 100000, [...list(99998, (i) => [i + 1, ((i + 1) % 99998) + 1]), [99999, 100000], [100000, 99999]]),
    build(random, 400, walk(random, 400, 200000)),
  ]
}
