function shuffled(random: Random, n: number) {
  const list = Array.from({ length: n }, (_, i) => i + 1)
  for (let i = n - 1; i > 0; i--) {
    const j = random(0, i)
    ;[list[i], list[j]] = [list[j], list[i]]
  }
  return list
}

function build(n: number, wish: (i: number) => number[], like: (i: number) => number[]) {
  const rows = (list: (i: number) => number[]) => Array.from({ length: n }, (_, i) => list(i).join(" ")).join("\n")
  return `${n}\n${rows(wish)}\n${rows(like)}`
}

function small(random: Random) {
  const n = random(1, 5)
  return build(n, () => shuffled(random, n), () => shuffled(random, n))
}

function large(random: Random) {
  const n = 500
  return build(n, () => shuffled(random, n), () => shuffled(random, n))
}

function edges(random: Random) {
  const n = 500
  const order = Array.from({ length: n }, (_, i) => i + 1)
  const back = [...order].reverse()
  const turned = (by: number) => order.map((_, i) => ((i + by) % n) + 1)
  return [
    "1\n1\n1",
    "2\n1 2\n1 2\n2 1\n2 1",
    "3\n1 2 3\n2 3 1\n3 1 2\n2 3 1\n3 1 2\n1 2 3",
    build(n, () => order, () => order),
    build(n, () => order, () => back),
    build(n, (i) => turned(i), (i) => turned(i + 1)),
    build(n, (i) => (i < n - 1 ? [...order.slice(i, n - 1), ...order.slice(0, i), n] : order), (i) => turned(i + 1)),
    build(6, () => shuffled(random, 6), () => shuffled(random, 6)),
    build(6, () => [1, 2, 3, ...shuffled(random, 3).map((shop) => shop + 3)], () => shuffled(random, 6)),
  ]
}
