function build(k: bigint | number, start: number, machines: number[][]) {
  return `${machines.length} ${k} ${start}\n${machines.map((machine) => machine.join(" ")).join("\n")}`
}

function list(random: Random, length: number, top: number) {
  return Array.from({ length }, () => [random(0, top), random(0, top)])
}

function gigantic(random: Random) {
  return BigInt(random(1, 999999)) * 10n ** 12n + BigInt(random(1, 999999999))
}

function small(random: Random) {
  const top = random(0, 1) ? 5 : 1000000000
  return build(random(1, 30), random(0, top), list(random, random(1, 6), top))
}

function large(random: Random) {
  return build(gigantic(random), random(0, 1000000000), list(random, 1000, 1000000000))
}

function edges(random: Random) {
  const top = 1000000000
  const longest = 10n ** 18n
  return [
    build(1, 0, [[0, 0]]),
    build(1, 1, [[1, 1], [2, 0]]),
    build(2, 5, [[0, 3]]),
    build(longest, 5, [[1, 0]]),
    build(longest, 0, [[1, 1]]),
    build(longest, top, [[1, top]]),
    build(longest, 7, [[0, 9], [3, 1]]),
    build(longest, 1, [[2, 0]]),
    build(longest - 1n, top, [[top, top]]),
    build(longest, top, Array.from({ length: 1000 }, () => [top, top])),
    build(top + 7, 3, [[5, 8]]),
    build(top + 6, 3, [[5, 8]]),
    build(290, random(0, top), list(random, 1000, 1000000000)),
    build(2n ** 59n, random(0, top), list(random, 1000, 1000000000)),
  ]
}
