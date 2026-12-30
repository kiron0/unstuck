function build(n: number, value: (i: number, j: number) => number) {
  const pairs = Array.from({ length: n }, () => Array<number>(n).fill(0))
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < i; j++) pairs[i][j] = pairs[j][i] = value(i, j)
  }
  return `${n}\n${pairs.map((row) => row.join(" ")).join("\n")}`
}

function small(random: Random) {
  const most = random(1, 20)
  const down = random(0, 10)
  return build(random(1, 7), () => random(-most - down, most))
}

function large(random: Random) {
  return build(15, () => random(-1000000, 1000000))
}

function edges(random: Random) {
  return [
    "1\n0",
    build(2, () => -1000000),
    build(2, () => 1000000),
    build(15, () => 1000000),
    build(15, () => -1000000),
    build(15, () => 0),
    build(15, (i, j) => (i % 5 === j % 5 ? 3 : -4)),
    build(15, (i, j) => (i - j === 1 ? 10 : -3)),
    build(10, () => random(-1000000, 1000000)),
    build(10, () => random(-10, 3)),
    build(10, (i, j) => (i % 3 === j % 3 ? random(0, 9) : random(-9, 2))),
    build(9, () => random(-5, 6)),
  ]
}
