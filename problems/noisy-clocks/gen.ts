function build(n: number, clocks: number[]) {
  return `${n} ${clocks.length}\n${clocks.join(" ")}`
}

function small(random: Random) {
  const most = [6, 15, 40][random(0, 2)]
  return build(random(1, 300), Array.from({ length: random(1, 6) }, () => random(1, most)))
}

function large() {
  return build(1000000000000000, Array.from({ length: 20 }, (_, i) => i + 21))
}

function edges(random: Random) {
  const N = 1000000000000000
  const list = (value: (i: number) => number) => Array.from({ length: 20 }, (_, i) => value(i))
  const primes = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71]
  return [
    build(1, [1]),
    build(1, [2]),
    build(N, [1]),
    build(12, [4, 6]),
    build(1000000, [6, 6, 12, 4]),
    build(N, primes),
    build(N, list(() => 1000000000)),
    build(N, list((i) => 1000000000 - i)),
    build(N, list((i) => 2 ** i)),
    build(N, list((i) => [2, 3, 4, 6, 8, 9, 12, 16, 18, 24, 27, 32, 36, 48, 54, 64, 72, 96, 108, 144][i])),
    build(N, list(() => random(2, 1000))),
    build(999999937, list(() => random(1, 1000000000))),
    build(500000, list(() => random(2, 60))),
  ]
}
