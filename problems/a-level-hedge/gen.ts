function list(length: number, item: (i: number) => number) {
  return Array.from({ length }, (_, i) => item(i))
}

function build(heights: number[], k: number) {
  return `${heights.length} ${k}\n${heights.join(" ")}`
}

function small(random: Random) {
  const n = random(1, 12)
  const most = [2, 9, 1000000000][random(0, 2)]
  return build(list(n, () => random(1, most)), random(1, n))
}

function large(random: Random) {
  return build(list(200000, () => random(1, 1000000000)), 100000)
}

function edges(random: Random) {
  const n = 200000
  const M = 1000000000
  return [
    "1 1\n1000000000",
    "2 2\n1 1000000000",
    "5 1\n4 2 9 1 7",
    "4 4\n3 3 3 3",
    build(list(n, (i) => (i < n / 2 ? 1 : M)), n),
    build(list(n, (i) => i * 5000 + 1), 99999),
    build(list(n, (i) => M - i * 5000), 1000),
    build(list(n, () => random(1, 3)), 50001),
    build(list(n, () => random(1, M)), 7),
    build(list(300, () => random(1, 40)), 60),
    build(list(300, () => random(1, M)), 61),
    build(list(300, (i) => (i % 50) * 10 + random(0, 3)), 40),
  ]
}
