function build(n: number, cherries: (i: number) => number) {
  return `${n}\n${Array.from({ length: n }, (_, i) => cherries(i)).join(" ")}`
}

function small(random: Random) {
  const most = [3, 12, 1000000][random(0, 2)]
  return build(random(1, 11), () => random(1, most))
}

function large(random: Random) {
  return build(3000, () => random(1, 1000000))
}

function edges(random: Random) {
  return [
    "1\n1",
    "1\n1000000",
    "2\n5 5",
    "3\n1 1000000 1",
    "4\n1 1000000 1 1",
    build(12, (i) => (i % 2 ? 1000000 : 1)),
    build(13, (i) => (i % 2 ? 1000000 : 1)),
    build(3000, () => 1000000),
    build(2999, () => 1000000),
    build(3000, (i) => i + 1),
    build(3000, (i) => (i % 2 ? 1000000 : 1)),
    build(2999, (i) => (i % 2 ? 1000000 : 1)),
    build(2999, (i) => (i === 1499 ? 1000000 : random(1, 9))),
  ]
}
