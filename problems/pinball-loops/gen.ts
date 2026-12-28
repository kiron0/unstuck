function build(random: Random, n: number, m: number, low: number, high: number) {
  const lanes: string[] = []
  const middle = Array.from({ length: n - 2 }, (_, i) => i + 2)
  for (let i = middle.length - 1; i > 0; i--) {
    const j = random(0, i)
    ;[middle[i], middle[j]] = [middle[j], middle[i]]
  }
  const way = [1, ...middle.slice(0, random(Math.floor(middle.length / 2), middle.length)), n]
  for (let i = 1; i < way.length; i++) lanes.push(`${way[i - 1]} ${way[i]} ${random(low, high)}`)
  while (lanes.length < m) lanes.push(`${random(1, n - 1)} ${random(1, n)} ${random(low, high)}`)
  return `${n} ${lanes.length}\n${lanes.join("\n")}`
}

function small(random: Random) {
  const n = random(2, 6)
  return build(random, n, random(n, 9), -5, random(0, 3))
}

function large(random: Random) {
  return build(random, 1000, 5000, -1000000, 1000)
}
