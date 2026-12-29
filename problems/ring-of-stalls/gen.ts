function build(stalls: number[]) {
  return `${stalls.length}\n${stalls.join(" ")}`
}

function small(random: Random) {
  const most = [2, 10, 1000000000][random(0, 2)]
  const top = random(0, 4) ? most : -1
  return build(Array.from({ length: random(1, 10) }, () => random(-most, top)))
}

function large(random: Random) {
  return build(Array.from({ length: 300000 }, () => random(-1000000000, 1000000000)))
}

function edges(random: Random) {
  const M = 1000000000
  const list = (length: number, money: (i: number) => number) => Array.from({ length }, (_, i) => money(i))
  return [
    "1\n0",
    "1\n-5",
    "1\n5",
    "3\n-3 -1 -2",
    "3\n0 -1 -2",
    "4\n5 -9 -9 5",
    build(list(300000, () => M)),
    build(list(300000, () => -M)),
    build(list(300000, (i) => (i < 100000 || i >= 200000 ? M : -M))),
    build(list(300000, (i) => (i % 2 ? M : -M))),
    build(list(300000, () => random(-M, -1))),
    build(list(2000, () => random(-100, 95))),
  ]
}
