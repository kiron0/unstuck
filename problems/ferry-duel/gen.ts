function build(n: number, lines: number[][]) {
  return `${n} ${lines.length}\n${lines.map((line) => line.join(" ")).join("\n")}`
}

function scatter(random: Random, n: number, m: number, back: number) {
  const lines = new Map<number, number[]>()
  for (let tries = 0; lines.size < m && tries < 10 * m; tries++) {
    const [a, b] = [random(1, n), random(1, n)]
    if (a === b || (a > b && random(1, 100) > back)) continue
    lines.set(a * (n + 1) + b, [a, b])
  }
  return build(n, lines.size ? [...lines.values()] : [[1, 2]])
}

function small(random: Random) {
  const n = random(2, 8)
  return scatter(random, n, random(1, 2 * n), [0, 20, 60, 100][random(0, 3)])
}

function large(random: Random) {
  return scatter(random, 120000, 200000, 60)
}

function edges(random: Random) {
  const list = (length: number, line: (i: number) => number[]) => Array.from({ length }, (_, i) => line(i))
  return [
    "2 1\n1 2",
    "2 1\n2 1",
    "2 2\n1 2\n2 1",
    "3 3\n1 2\n2 3\n3 1",
    "4 4\n1 2\n2 1\n2 3\n3 4",
    build(200000, list(199999, (i) => [i + 1, i + 2])),
    build(200000, list(200000, (i) => [i + 1, ((i + 1) % 200000) + 1])),
    build(200000, list(199999, (i) => [1, i + 2])),
    build(200000, list(199999, (i) => [i + 2, 1])),
    build(100000, list(199998, (i) => (i % 2 ? [(i >> 1) + 2, (i >> 1) + 1] : [(i >> 1) + 1, (i >> 1) + 2]))),
    scatter(random, 200000, 200000, 5),
    scatter(random, 60, 100, 40),
  ]
}
