function build(random: Random, n: number, k: number, x: number, top: number) {
  return `${n} ${k} ${x}\n${Array.from({ length: n }, () => random(1, top)).join(" ")}`
}

function small(random: Random) {
  const n = random(1, 10)
  const k = random(1, n)
  const top = random(1, 8)
  return build(random, n, k, random(k, Math.max(k, Math.floor((k * (top + 2)) / 2))), top)
}

function large(random: Random) {
  return build(random, 36, 18, 90000, 10000)
}

function edges(random: Random) {
  const all = (n: number, k: number, x: number, price: number) => `${n} ${k} ${x}\n${Array(n).fill(price).join(" ")}`
  const doubles = Array.from({ length: 36 }, (_, i) => 1 << (i % 30))
  return ["1 1 1\n1", "1 1 1\n2", "2 1 5\n5 5", all(36, 18, 18, 1), all(36, 36, 36, 1), all(36, 1, 1000000000, 1000000000), all(36, 36, 1000000000, 1000000000), `36 20 ${2 ** 20 + 12345}\n${doubles.join(" ")}`, build(random, 35, 9, 1000000000, 1000000000)]
}
