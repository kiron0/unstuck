function build(random: Random, n: number, near: (i: number) => number, joy: (i: number) => number, mixed = true) {
  const names = Array.from({ length: n }, (_, i) => i + 1)
  for (let i = n - 1; mixed && i > 0; i--) {
    const j = random(0, i)
    ;[names[i], names[j]] = [names[j], names[i]]
  }
  const joys = names.map((_, i) => joy(i))
  const paths = names.slice(1).map((name, i) => {
    const pair = [name, names[near(i + 1)]]
    return (random(0, 1) ? pair : pair.reverse()).join(" ")
  })
  return [n, joys.join(" "), ...paths].join("\n")
}

function small(random: Random) {
  const most = random(0, 1) ? 2 : 20
  const down = random(0, 3) ? most : 0
  const back = random(1, 10)
  return build(random, random(1, 12), (i) => random(Math.max(0, i - back), i - 1), () => random(-most, down))
}

function large(random: Random) {
  return build(random, 200000, (i) => random(Math.max(0, i - 50), i - 1), () => random(-10000, 9000))
}

function edges(random: Random) {
  const n = 200000
  const any = () => random(-10000, 10000)
  return [
    "1\n0",
    "1\n-10000",
    "2\n0 0\n1 2",
    build(random, n, (i) => i - 1, () => 10000, false),
    build(random, n, (i) => i - 1, any),
    build(random, n, () => 0, any),
    build(random, n, (i) => (i - 1) >> 1, () => -10000),
    build(random, n, (i) => (i - 1) >> 1, any),
    build(random, 1200, (i) => i - 1, () => random(-3, 3)),
    build(random, 1200, (i) => random(0, i - 1), () => 0),
    build(random, 1200, (i) => (i < 600 ? i - 1 : i - 600), any),
    build(random, 1200, (i) => (i - 1) >> 1, () => random(-10, -1)),
    build(random, 1200, (i) => random(Math.max(0, i - 4), i - 1), () => random(-5, 4)),
  ]
}
