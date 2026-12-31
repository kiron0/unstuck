function build(n: number, number: (i: number) => number) {
  return `${n}\n${Array.from({ length: n }, (_, i) => number(i)).join(" ")}`
}

const top = 1073741823

function small(random: Random) {
  const most = [1, 7, 100, top][random(0, 3)]
  return build(random(1, 9), () => random(0, most))
}

function large(random: Random) {
  return build(200000, () => random(0, top))
}

function edges(random: Random) {
  const n = 200000
  return [
    "1\n0",
    "1\n1073741823",
    "2\n1073741823 1073741823",
    build(n, () => 0),
    build(n, () => top),
    build(n, () => 1),
    build(n, (i) => (i === n - 1 ? 1 : 0)),
    build(n, (i) => 2 ** (i % 30)),
    build(n - 1, () => random(0, 1) * 536870912),
    build(16, () => random(0, top)),
    build(16, () => random(0, 3)),
  ]
}
