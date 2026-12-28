function build(random: Random, n: number, k: number, c: number, low: number, top: number) {
  return `${n} ${k} ${c}\n${Array.from({ length: n }, () => random(low, top)).join(" ")}`
}

function small(random: Random) {
  const n = random(1, 6)
  const k = random(1, Math.min(n, 4))
  return build(random, n, k, random(Math.ceil(n / k), n), 1, random(2, 12))
}

function large(random: Random) {
  return build(random, 13, 4, 4, 100000, 1000000)
}

function edges(random: Random) {
  return [
    "1 1 1\n1000000",
    `13 13 1\n${Array.from({ length: 13 }, (_, i) => i + 1).join(" ")}`,
    `13 1 13\n${Array(13).fill(1000000).join(" ")}`,
    `13 5 3\n${Array(13).fill(1000000).join(" ")}`,
    build(random, 13, 5, 3, 900000, 1000000),
    build(random, 13, 6, 13, 1, 1000000),
    build(random, 13, 6, 3, 1, 1000000),
    build(random, 13, 7, 2, 1, 1000000),
    build(random, 13, 4, 13, 900000, 1000000),
    build(random, 13, 3, 5, 900000, 1000000),
    build(random, 13, 5, 13, 999000, 1000000),
  ]
}
