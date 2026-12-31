function build(k: number, switches: number[]) {
  return `${switches.length} ${k}\n${switches.join(" ")}`
}

function row(random: Random, n: number, k: number, most: number) {
  return build(k, Array.from({ length: n }, () => random(0, most)))
}

function small(random: Random) {
  const most = [3, 7, 15, 1000000000][random(0, 3)]
  return row(random, random(1, 12), random(1, most), most)
}

function large(random: Random) {
  return row(random, 100000, random(300000000, 700000000), 1000000000)
}

function edges(random: Random) {
  const n = 100000
  const list = (number: (i: number) => number) => Array.from({ length: n }, (_, i) => number(i))
  return [
    "1 1\n0",
    "1 1000000000\n1000000000",
    "2 1\n1000000000 1000000000",
    build(1, list(() => 0)),
    build(1000000000, list(() => 1000000000)),
    build(1, list((i) => i)),
    build(536870912, list((i) => 2 ** (i % 30))).replace(/1073741824/g, "1000000000"),
    row(random, n, 1, 1000000000),
    row(random, n, 1000000000, 1000000000),
    row(random, n, 5, 15),
    row(random, 3000, 511, 1023),
    row(random, 3000, 400000000, 1000000000),
  ]
}
