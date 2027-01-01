function build(money: number, things: number[][]) {
  return [[things.length, money], ...things].map((line) => line.join(" ")).join("\n")
}

function list(length: number, thing: (i: number) => number[]) {
  return Array.from({ length }, (_, i) => thing(i))
}

function small(random: Random) {
  const top = random(1, 30)
  return build(
    random(0, 120),
    list(random(1, 6), () => [random(1, 5), random(0, top), random(1, 9)]),
  )
}

function large(random: Random) {
  return build(
    random(900000000000, 1000000000000),
    list(100000, () => [random(1, 20), random(0, 1000000), random(1, 20)]),
  )
}

function edges(random: Random) {
  const n = 100000
  const most = 1000000000000
  const full = 1000000000
  return [
    build(0, [[1, 0, 1]]),
    build(0, [[3, 11, 4], [2, 7, 1]]),
    build(most, [[1, full, 1]]),
    build(most, [[1000, 0, 1000]]),
    build(most, [[1000, full, 1000], [1, 0, 1]]),
    build(most, list(n, () => [1, 0, 1])),
    build(most, list(n, () => [1, full, 1])),
    build(most, list(n, () => [1000, 0, 1000])),
    build(most, list(n, (i) => (i === n - 1 ? [1, 0, 1] : [1, full, 1000]))),
    build(0, list(n, () => [random(1, 1000), random(900000000, full), random(1, 1000)])),
    build(random(1, 1000), list(n, () => [1, random(0, 1), 1])),
    build(5000, list(40, () => [random(1, 9), random(0, 400), random(1, 9)])),
  ]
}
