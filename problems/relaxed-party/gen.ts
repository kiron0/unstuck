function build(n: number, fun: (i: number) => number, above: (member: number) => number) {
  const values = Array.from({ length: n }, (_, i) => fun(i))
  const links = Array.from({ length: n - 1 }, (_, i) => above(i + 2))
  return `${n}\n${values.join(" ")}\n${links.join(" ")}`
}

function small(random: Random) {
  const most = [2, 5, 10000][random(0, 2)]
  const reach = random(1, 9)
  return build(random(2, 9), () => random(1, most), (member) => random(Math.max(1, member - reach), member - 1))
}

function large(random: Random) {
  return build(100000, () => random(1, 10000), (member) => random(1, member - 1))
}

function edges(random: Random) {
  const n = 100000
  return [
    "2\n1 1\n1",
    "2\n10000 9999\n1",
    "3\n1 2 1\n1 2",
    "4\n5 1 1 5\n1 2 3",
    build(n, () => 10000, (member) => member - 1),
    build(n, () => 10000, () => 1),
    build(n, (i) => (i ? 1 : 10000), () => 1),
    build(n, () => random(1, 10000), (member) => random(Math.max(1, member - 3), member - 1)),
    build(n, () => random(1, 3), (member) => member >> 1),
    build(14, () => random(1, 4), (member) => random(Math.max(1, member - 2), member - 1)),
    build(14, () => random(1, 4), (member) => member - 1),
  ]
}
