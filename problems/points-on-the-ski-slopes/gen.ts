type Pick = (i: number) => number

function mountain(random: Random, n: number, k: number, parent: Pick, points: Pick, mix = true) {
  const names = Array.from({ length: n + 1 }, (_, i) => i)
  for (let i = n; i > 2 && mix; i--) {
    const j = random(2, i)
    ;[names[i], names[j]] = [names[j], names[i]]
  }
  const above = Array<number>(n + 1)
  for (let i = 2; i <= n; i++) above[names[i]] = names[parent(i)]
  const lines = [[n, k], Array.from({ length: n }, (_, i) => points(i))]
  if (n > 1) lines.push(above.slice(2))
  return lines.map((line) => line.join(" ")).join("\n")
}

function small(random: Random) {
  const most = random(1, 4)
  const back = random(1, 9)
  return mountain(random, random(1, 10), random(-3, 4), (i) => random(Math.max(1, i - back), i - 1), () => random(-most, most))
}

function large(random: Random) {
  return mountain(random, 200000, random(-20, 20), (i) => random(Math.max(1, i - 5), i - 1), () => random(-50, 50))
}

function edges(random: Random) {
  const n = 200000
  const top = 1000000000
  const line = (i: number) => i - 1
  return [
    "1 0\n0",
    "1 -1000000000\n-1000000000",
    mountain(random, n, 0, line, () => 0),
    mountain(random, n, top, line, () => top, false),
    mountain(random, n, 0, line, (i) => (i % 2 ? top : -top), false),
    mountain(random, n, -7, line, () => random(-3, 3)),
    mountain(random, n, 5, () => 1, () => random(-5, 5)),
    mountain(random, n, 1, (i) => i >> 1, () => random(-2, 2)),
    mountain(random, n, 0, (i) => (i <= n / 2 ? i - 1 : n / 2), () => random(-1, 1)),
    mountain(random, 3000, 0, line, () => random(-2, 2)),
    mountain(random, 3000, 3, (i) => random(1, i - 1), () => random(-4, 4)),
  ]
}
