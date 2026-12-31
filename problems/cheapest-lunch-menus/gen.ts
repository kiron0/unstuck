function build(k: number, dishes: number[], sweets: number[]) {
  return [[dishes.length, sweets.length, k], dishes, sweets].map((row) => row.join(" ")).join("\n")
}

function list(length: number, price: (i: number) => number) {
  return Array.from({ length }, (_, i) => price(i))
}

function small(random: Random) {
  const n = random(1, 7)
  const m = random(1, 7)
  const most = random(1, 15)
  return build(random(1, n * m), list(n, () => random(1, most)), list(m, () => random(1, most)))
}

function large(random: Random) {
  const price = () => random(1, 1000000000)
  return build(100000, list(100000, price), list(100000, price))
}

function edges(random: Random) {
  const n = 100000
  const top = 1000000000
  const price = () => random(1, top)
  return [
    build(1, [1], [top]),
    build(4, [3, 3], [3, 3]),
    build(n, [top], list(n, price)),
    build(n, list(n, price), [1]),
    build(n, list(n, () => top), list(n, () => top)),
    build(n, list(n, (i) => i + 1), list(n, (i) => n - i)),
    build(n, list(n, (i) => i + 1), list(n, () => top)),
    build(n, list(400, price), list(250, price)),
    build(n, list(700, () => random(1, 50)), list(700, () => random(1, 50))),
    build(n, list(1000, (i) => (i + 1) * 1000), list(1000, (i) => i + 1)),
  ]
}
