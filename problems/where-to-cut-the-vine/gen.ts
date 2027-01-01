function build(random: Random, below: number[], mixed = true) {
  const n = below.length + 1
  const names = Array.from({ length: n + 1 }, (_, i) => i)
  for (let i = n; mixed && i > 2; i--) {
    const other = random(2, i)
    const name = names[i]
    names[i] = names[other]
    names[other] = name
  }
  const result = new Array<number>(n - 1)
  below.forEach((lower, i) => (result[names[i + 2] - 2] = names[lower]))
  return `${n}\n${result.join(" ")}`
}

function vine(random: Random, n: number, back: number) {
  const open = [1, 1]
  const below: number[] = []
  for (let knot = 2; knot <= n; knot++) {
    const place = random(Math.max(0, open.length - back), open.length - 1)
    below.push(open[place])
    open[place] = open[open.length - 1]
    open.pop()
    open.push(knot, knot)
  }
  return below
}

function small(random: Random) {
  return build(random, vine(random, random(2, 14), random(1, 12)))
}

function large(random: Random) {
  return build(random, vine(random, 200000, 200000))
}

function edges(random: Random) {
  const n = 200000
  return [
    build(random, [1]),
    build(random, [1, 2]),
    build(random, [1, 1]),
    build(random, [1, 1, 2, 2, 3, 3]),
    build(random, Array.from({ length: n - 1 }, (_, i) => i + 1), false),
    build(random, Array.from({ length: n - 1 }, (_, i) => i + 1)),
    build(random, Array.from({ length: n - 1 }, (_, i) => Math.floor((i + 2) / 2))),
    build(random, Array.from({ length: n - 1 }, (_, i) => Math.max(1, i))),
    build(random, Array.from({ length: n - 1 }, (_, i) => (i % 2 ? i : i + 1))),
    build(random, vine(random, n, 3)),
    build(random, vine(random, n, 1000)),
    build(random, vine(random, 900, 900)),
  ]
}
