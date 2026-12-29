function build(requests: number[][]) {
  return `${requests.length}\n${requests.map((request) => request.join(" ")).join("\n")}`
}

function scatter(random: Random, n: number, days: number, longest: number, fee: number) {
  return build(
    Array.from({ length: n }, () => {
      const first = random(1, days)
      return [first, Math.min(days, first + random(0, longest)), random(1, fee)]
    }),
  )
}

function small(random: Random) {
  return scatter(random, random(1, 8), random(1, 14), random(0, 6), [3, 20, 1000000000][random(0, 2)])
}

function large(random: Random) {
  return scatter(random, 200000, 1000000000, 100000, 1000000000)
}

function edges(random: Random) {
  const M = 1000000000
  const list = (n: number, request: (i: number) => number[]) => Array.from({ length: n }, (_, i) => request(i))
  return [
    build([[1, 1, 1]]),
    build([[1, M, M]]),
    build([[1, 4, 10], [4, 6, 10]]),
    build([[1, 4, 10], [5, 6, 10]]),
    build(list(9, (i) => [i + 1, i + 1, 5])),
    build(list(9, (i) => [i + 1, i + 2, 5])),
    build(list(200000, (i) => [i + 1, i + 1, M])),
    build(list(200000, (i) => [i + 1, M - i, i + 1])),
    build(list(200000, () => [5, 5, random(1, M)])),
    build(list(200000, (i) => [2 * i + 1, 2 * i + 3, random(1, 100)])),
    scatter(random, 14, 30, 8, 50),
  ]
}
