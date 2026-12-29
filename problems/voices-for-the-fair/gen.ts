function build(random: Random, n: number, m: number, price: () => number, chance: () => number) {
  const lines = Array.from({ length: n }, () => {
    const part = chance()
    const languages = Array.from({ length: m }, (_, i) => i + 1).filter(() => random(1, 100) <= part)
    return [price(), languages.length, ...languages].join(" ")
  })
  return `${n} ${m}\n${lines.join("\n")}`
}

function small(random: Random) {
  const most = [1, 9, 1000000][random(0, 2)]
  const part = random(20, 60)
  return build(random, random(1, 8), random(1, 5), () => random(1, most), () => part)
}

function large(random: Random) {
  return build(random, 100, 16, () => random(1, 1000000), () => random(5, 40))
}

function edges(random: Random) {
  const M = 1000000
  const single = Array.from({ length: 100 }, (_, i) => `${M - i} 1 ${(i % 16) + 1}`)
  return [
    "1 1\n1000000 1 1",
    "1 1\n1 0",
    "2 2\n3 2 1 2\n3 2 2 1",
    `100 16\n${single.join("\n")}`,
    build(random, 100, 16, () => random(1, M), () => 100),
    build(random, 100, 16, () => 1, () => 12),
    build(random, 100, 16, () => random(1, 50), () => 50),
    build(random, 100, 16, () => random(1, M), () => 3),
    build(random, 14, 16, () => random(1, 60), () => 35),
    build(random, 14, 10, () => random(1, 60), () => 30),
    build(random, 14, 7, () => random(1, 9), () => 25),
  ]
}
