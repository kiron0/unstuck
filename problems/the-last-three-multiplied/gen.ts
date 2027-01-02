function build(n: bigint, k: number, row: number[]) {
  return `${n} ${k}\n${row.join(" ")}`
}

function small(random: Random) {
  const top = random(0, 1) ? 5 : 1000000000
  return build(BigInt(random(1, random(0, 1) ? 12 : 300)), random(1, top), [random(1, top), random(1, top), random(1, top)])
}

function large(random: Random) {
  const top = 1000000000
  return build(BigInt(random(1, top)) * BigInt(random(1, top)), random(1, top), [random(1, top), random(1, top), random(1, top)])
}

function edges() {
  const top = 1000000000
  const last = 10n ** 18n
  return [
    build(1n, 1, [1, 1, 1]),
    build(1n, 7, [5, 6, 8]),
    build(3n, 7, [5, 6, 8]),
    build(4n, 7, [5, 6, 8]),
    build(50n, 2, [1, 2, 3]),
    build(36n, 1, [2, 1, 1]),
    build(37n, 2, [1, 1, 1]),
    build(5000n, top, [top, top, top]),
    build(last, 1, [1, 1, 1]),
    build(last, 2, [1, 1, 1]),
    build(last, top, [top, top, top]),
    build(last - 1n, 3, [top, 1, top - 1]),
    build(2n ** 59n + 3n, 11, [13, 17, 19]),
  ]
}
