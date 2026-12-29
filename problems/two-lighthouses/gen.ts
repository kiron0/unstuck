function build(nights: number[][]) {
  return `${nights.length}\n${nights.map((night) => night.join(" ")).join("\n")}`
}

function night(random: Random, most: number, shared = 1) {
  const [p, q] = [shared * random(1, most), shared * random(1, most)]
  const a = random(1, p)
  const b = random(1, q)
  const moved = b - (b % shared) + (a % shared)
  return [a, p, random(0, 3) && moved >= 1 && moved <= q ? moved : b, q]
}

function small(random: Random) {
  const most = [6, 30, 200][random(0, 2)]
  return build(Array.from({ length: random(1, 6) }, () => night(random, most, random(1, 6))))
}

function large(random: Random) {
  return build(Array.from({ length: 100000 }, () => night(random, 1000000000)))
}

function edges(random: Random) {
  const M = 1000000000
  return [
    "1\n1 1 1 1",
    "1\n1 1 7 9",
    "1\n4 9 1 1",
    `1\n1 ${M} 1 ${M}`,
    `1\n${M} ${M} 1 ${M}`,
    `1\n1 ${M} 2 ${M - 1}`,
    `1\n${M} ${M} 1 ${M - 1}`,
    `1\n1 ${M - 1} ${M} ${M}`,
    `2\n1 433494437 5 701408733\n7 701408733 6 433494437`,
    `2\n3 6 9 12\n5 6 3 10`,
    build(Array.from({ length: 100000 }, () => night(random, 1000, 1000000))),
    build(Array.from({ length: 1000 }, () => night(random, 60, 5))),
  ]
}
