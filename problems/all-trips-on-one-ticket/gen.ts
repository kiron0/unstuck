function build(n: number, k: number, lines: number[][]) {
  return [`${n} ${lines.length} ${k}`, ...lines.map((line) => line.join(" "))].join("\n")
}

function list(length: number, line: (i: number) => number[]) {
  return Array.from({ length }, (_, i) => line(i))
}

function pair(random: Random, n: number) {
  const a = random(1, n)
  return [a, ((a - 1 + random(1, n - 1)) % n) + 1]
}

function small(random: Random) {
  const n = random(2, 6)
  return build(n, random(1, [3, 12, 200][random(0, 2)]), list(random(0, 3 * n), () => pair(random, n)))
}

function large(random: Random) {
  const k = random(1, 999999) * 1000000000 + random(0, 999999999)
  return build(60, k, list(5000, () => pair(random, 60)))
}

function edges(random: Random) {
  const top = 1000000000000000
  const ring = list(60, (i) => [i + 1, ((i + 1) % 60) + 1])
  return [
    "2 0 1",
    "2 1 1\n1 2",
    "2 1 1\n2 1",
    `2 1 ${top}\n1 2`,
    `2 2 ${top}\n1 2\n2 1`,
    `2 2 ${top - 1}\n1 2\n2 1`,
    build(2, top, list(5000, (i) => (i % 2 ? [1, 2] : [2, 1]))),
    build(60, top, ring),
    build(60, 58, ring),
    build(60, 59, ring),
    build(60, 2 ** 49 - 1, [...ring, [5, 3]]),
    build(60, 2 ** 49 - 2, list(3540, (i) => [Math.floor(i / 59) + 1, (i % 59) + 1 + Number(i % 59 >= Math.floor(i / 59))])),
    build(60, 59, list(1770, () => pair(random, 60)).map(([a, b]) => [Math.min(a, b), Math.max(a, b)])),
    build(60, 500, list(5000, () => pair(random, 60))),
  ]
}
