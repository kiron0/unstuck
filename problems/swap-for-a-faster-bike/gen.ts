type Pick = (i: number) => number

function land(random: Random, n: number, m: number, longest: number, parent: Pick, bike: Pick) {
  const roads: number[][] = []
  const add = (u: number, v: number) => roads.push(random(0, 1) ? [u, v, random(1, longest)] : [v, u, random(1, longest)])
  for (let i = 2; i <= n; i++) add(i, parent(i))
  while (roads.length < m) {
    const u = random(1, n)
    const v = random(1, n)
    if (u !== v) add(u, v)
  }
  const bikes = Array.from({ length: n }, (_, i) => bike(i + 1))
  return [[n, roads.length], bikes, ...roads].map((row) => row.join(" ")).join("\n")
}

function small(random: Random) {
  const n = random(2, 7)
  return land(random, n, random(n - 1, 2 * n), random(3, 20), (i) => random(1, i - 1), () => random(1, 12))
}

function large(random: Random) {
  return land(random, 500, 1000, 100000, (i) => random(Math.max(1, i - 12), i - 1), (i) => Math.min(1000, Math.max(1, 1000 - 2 * i + random(-150, 150))))
}

function edges(random: Random) {
  const far = (i: number) => i - 1
  const any = (i: number) => random(1, i - 1)
  const free = () => random(1, 1000)
  return [
    "2 1\n1000 1\n1 2 100000",
    land(random, 500, 499, 100000, far, () => 1000),
    land(random, 500, 499, 100000, far, (i) => 1001 - i),
    land(random, 500, 499, 100000, far, (i) => 500 + i),
    land(random, 500, 1000, 100000, far, (i) => 1001 - 2 * i),
    land(random, 500, 499, 100000, () => 1, free),
    land(random, 500, 1000, 100000, any, free),
    land(random, 500, 1000, 1, any, free),
    land(random, 45, 1000, 100000, any, free),
    land(random, 40, 60, 100000, any, free),
    land(random, 40, 45, 50, (i) => Math.max(1, i - random(1, 3)), free),
  ]
}
