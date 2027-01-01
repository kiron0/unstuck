function small(random: Random) {
  const n = random(1, 80)
  const a = random(1, 10 ** random(1, 12))
  const b = random(1, 10 ** random(0, 12))
  return [n, a, b, random(2, 10 ** random(1, 9))].join(" ")
}

function large(random: Random) {
  const n = 10 ** random(6, 12)
  return [random(n / 2, n), random(1, 1000), random(1, 10 ** 17 / n), random(500000000, 1000000000)].join(" ")
}

function edges(random: Random) {
  const top = 10 ** 12
  const large = 10 ** 9
  return [
    [1, 1, 1, 2],
    [1, top, top, large],
    [5, 3, 5, 97531],
    [9, 1, 1, large],
    [10, 1, 1, large],
    [100, 1, 1, 99],
    [top, 1, 1, large - 63],
    [top, top, 10 ** 6 - 2, large],
    [10 ** 6 - 2, 1, top, large - 63],
    [999, 9, 10, large],
    [1000, 1, 999, 998244353],
    [1500, 99, 100, 7],
    [top, 1, 2, 10],
    [top, 7, 10 ** 5, 999999937],
    [random(1, 2000), 1, random(1, 5000), random(2, large)],
  ].map((line) => line.join(" "))
}
