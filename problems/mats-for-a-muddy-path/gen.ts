function build(k: number, l: number, path: string) {
  return `${path.length} ${k} ${l}\n${path}`
}

function mud(random: Random, n: number, part: number) {
  return Array.from({ length: n }, () => (random(1, 100) <= part ? "#" : ".")).join("")
}

function small(random: Random) {
  const n = random(1, 16)
  return build(random(1, Math.min(n, 5)), random(1, Math.min(n, 6)), mud(random, n, random(20, 100)))
}

function large(random: Random) {
  return build(2000, 60, mud(random, 200000, 30))
}

function edges(random: Random) {
  const n = 200000
  return [
    build(1, 1, "."),
    build(1, 1, "#"),
    build(n, n, "#".repeat(n)),
    build(1, n, "#".repeat(n)),
    build(100000, 1, "#".repeat(n)),
    build(700, 100, "#".repeat(n)),
    build(50, 1000, mud(random, n, 5)),
    build(30, 7, mud(random, 1000, 40)),
    build(300, 2, mud(random, 1500, 60)),
  ]
}
