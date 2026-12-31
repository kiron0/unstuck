function build(random: Random, loads: number[], mixed = true) {
  const n = loads.length
  const names = Array.from({ length: n }, (_, i) => i + 1)
  if (mixed) {
    for (let i = n - 1; i > 0; i--) {
      const j = random(0, i)
      const name = names[i]
      names[i] = names[j]
      names[j] = name
    }
  }
  const cards = new Array<string>(n)
  loads.forEach((load, i) => (cards[names[i] - 1] = `${load} ${names[i + 1] ?? 0}`))
  return [`${n} ${names[0]}`, ...cards].join("\n")
}

function list(n: number, load: (i: number) => number) {
  return Array.from({ length: n }, (_, i) => load(i))
}

function small(random: Random) {
  const most = [2, 5, 100][random(0, 2)]
  return build(random, list(random(1, 12), () => random(1, most)))
}

function large(random: Random) {
  return build(random, list(200000, () => random(1, 1000000000)))
}

function edges(random: Random) {
  const n = 200000
  return [
    "1 1\n7 0",
    "2 2\n9 0\n9 1",
    build(random, list(n, () => 5)),
    build(random, list(n, (i) => i + 1)),
    build(random, list(n, (i) => n - i)),
    build(random, list(n, () => random(1, 3)), false),
    build(random, list(131072, (i) => (i % 2 ? i + 1 : 1000000000 - i))),
    build(random, list(131071, () => random(1, 1000))),
    build(random, list(2000, () => random(1, 40))),
    build(random, list(1025, (i) => (i < 1024 ? i + 2 : 1))),
  ]
}
