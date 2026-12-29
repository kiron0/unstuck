function build(random: Random, n: number, extra: number, near: (i: number) => number, far: (i: number) => number) {
  const names = Array.from({ length: n }, (_, i) => i + 1)
  for (let i = n - 1; i > 0; i--) {
    const j = random(0, i)
    ;[names[i], names[j]] = [names[j], names[i]]
  }
  const pairs = new Set<number>()
  const add = (one: number, other: number) => {
    if (one !== other) pairs.add(Math.min(one, other) * n + Math.max(one, other))
  }
  for (let i = 1; i < n; i++) add(i, near(i))
  for (let i = 0; i < extra; i++) {
    const one = random(0, n - 1)
    add(one, far(one))
  }
  const lines = [...pairs].map((pair) => `${names[Math.floor(pair / n)]} ${names[pair % n]}`)
  return `${n} ${lines.length}\n${lines.join("\n")}`
}

function small(random: Random) {
  const n = random(2, 9)
  const back = random(1, 8)
  return build(random, n, random(0, 5), (i) => random(Math.max(0, i - back), i - 1), () => random(0, n - 1))
}

function large(random: Random) {
  const n = 100000
  return build(random, n, 100000, (i) => random(0, i - 1), () => random(0, n - 1))
}

function edges(random: Random) {
  const n = 100000
  const never = (i: number) => i
  return [
    "2 1\n2 1",
    "5 6\n1 2\n2 3\n3 1\n3 4\n4 5\n5 3",
    build(random, n, 0, (i) => i - 1, never),
    build(random, n, 0, () => 0, never),
    build(random, n, 60000, (i) => i - 1, (i) => Math.min(n - 1, i + 2)),
    build(random, n, 20000, (i) => i - 1, (i) => Math.max(0, i - random(2, 9))),
    build(random, 400, 200, (i) => i - 1, (i) => Math.max(0, i - random(2, 5))),
    build(random, 400, 150, (i) => random(0, i - 1), () => random(0, 399)),
    build(random, 400, 300, (i) => random(Math.max(0, i - 4), i - 1), (i) => Math.max(0, i - random(2, 12))),
  ]
}
