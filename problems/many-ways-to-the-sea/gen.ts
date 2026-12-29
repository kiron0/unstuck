function build(n: number, k: number, lines: string[]) {
  return `${n} ${lines.length} ${k}\n${lines.join("\n")}`
}

function between(random: Random, n: number, most: number) {
  const a = random(1, n)
  return `${a} ${((a + random(1, n - 1) - 1) % n) + 1} ${random(1, most)}`
}

function small(random: Random) {
  const n = random(2, 6)
  const most = [2, 10, 100000][random(0, 2)]
  return build(n, random(1, 10), Array.from({ length: random(1, 10) }, () => between(random, n, most)))
}

function large(random: Random) {
  const n = 20000
  const lines = Array.from({ length: n - 1 }, (_, i) => `${i + 1} ${i + 2} ${random(1, 100000)}`)
  while (lines.length < 50000) {
    const a = random(1, n - 60)
    lines.push(`${a} ${a + random(1, 60)} ${random(1, 100000)}`)
  }
  return build(n, 10, lines)
}

function edges(random: Random) {
  const n = 20000
  const list = (length: number, line: (i: number) => string) => Array.from({ length }, (_, i) => line(i))
  return [
    "2 1 1\n1 2 1",
    "2 1 10\n2 1 5",
    "2 2 10\n1 2 1\n2 1 1",
    "3 1 4\n1 2 3",
    "4 4 10\n1 2 1\n2 3 1\n3 2 1\n3 4 1",
    build(2, 10, list(50000, () => "1 2 100000")),
    build(n, 10, [...list(n - 1, (i) => `${i + 1} ${i + 2} 100000`), ...list(n - 1, (i) => `${i + 2} ${i + 1} 100000`)]),
    build(n, 10, list(49998, (i) => `${Math.floor(i / 2) % (n - 1) + 1} ${(Math.floor(i / 2) % (n - 1)) + 2} 1`)),
    build(n, 10, list(50000, () => between(random, n, 100000))),
    build(300, 10, list(50000, () => between(random, 300, 100000))),
    build(30, 10, list(140, () => between(random, 30, 1000))),
  ]
}
