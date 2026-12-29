function build(limits: number[], paths: number[][]) {
  return `${limits.length + 2} ${paths.length}\n${limits.join(" ")}\n${paths.map((path) => path.join(" ")).join("\n")}`
}

function scatter(random: Random, n: number, m: number, most: number, reach = n) {
  const pairs: number[][] = []
  for (let a = 1; a <= n; a++) for (let b = a + 1; b <= Math.min(n, a + reach); b++) if (a > 1 || b < n) pairs.push(random(0, 1) ? [a, b] : [b, a])
  for (let i = pairs.length - 1; i > 0; i--) {
    const j = random(0, i)
    ;[pairs[i], pairs[j]] = [pairs[j], pairs[i]]
  }
  return build(Array.from({ length: n - 2 }, () => random(0, most)), pairs.slice(0, m))
}

function small(random: Random) {
  const n = random(3, 8)
  return scatter(random, n, random(1, 14), [2, 9, 1000000][random(0, 2)], random(2, 7))
}

function large(random: Random) {
  return scatter(random, 200, 2000, 1000000, 15)
}

function edges(random: Random) {
  const M = 1000000
  const list = <T>(length: number, value: (i: number) => T) => Array.from({ length }, (_, i) => value(i))
  const layers: number[][] = []
  for (let row = 0; row < 14; row++) {
    layers.push([1, 2 + row], [2 + 13 * 14 + row, 200])
    for (let column = 0; column < 13; column++) {
      for (let step = 0; step < 5; step++) layers.push([2 + 14 * column + row, 2 + 14 * (column + 1) + ((row + step * 3) % 14)])
    }
  }
  return [
    "3 1\n5\n1 2",
    "3 2\n5\n1 2\n2 3",
    "3 2\n0\n3 2\n2 1",
    "4 4\n3 8\n1 2\n1 3\n2 4\n3 4",
    build([1, 1, 1, 1], [[1, 2], [1, 3], [2, 4], [2, 5], [3, 4], [4, 6], [5, 6]]),
    build(list(198, () => M), list(396, (i) => (i < 198 ? [1, i + 2] : [i - 196, 200]))),
    build(list(198, () => M), list(199, (i) => [200 - i, 199 - i])),
    build(list(198, () => random(1, M)), layers.filter(([a, b]) => a !== b).slice(0, 2000)),
    scatter(random, 200, 2000, M),
    scatter(random, 60, 1700, M),
    scatter(random, 200, 2000, 1, 12),
    scatter(random, 13, 30, 50),
  ]
}
