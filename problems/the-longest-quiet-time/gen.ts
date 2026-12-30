function build(n: number, machine: (i: number) => [number, number]) {
  return [n, ...Array.from({ length: n }, (_, i) => machine(i).join(" "))].join("\n")
}

function any(random: Random, last: number, longest: number): [number, number] {
  const from = random(0, last - 1)
  return [from, random(from + 1, Math.min(last, from + longest))]
}

function small(random: Random) {
  const last = random(1, 60)
  const longest = random(1, 20)
  return build(random(1, 9), () => any(random, last, longest))
}

function large(random: Random) {
  return build(200000, () => any(random, 1000000000, 20000))
}

function edges(random: Random) {
  const n = 200000
  const top = 1000000000
  return [
    "1\n0 1",
    `1\n0 ${top}`,
    `2\n${top - 1} ${top}\n0 1`,
    "2\n0 5\n5 9",
    build(n, (i) => [i, i + 1]),
    build(n, (i) => [i * 5000, i * 5000 + 1]),
    build(n, (i) => [i, top - i]),
    build(n, (i) => [(n - i) * 100, (n - i) * 100 + 50]),
    build(n, (i) => (i ? [i * 3, i * 3 + 1] : [0, top])),
    build(n, () => any(random, top, 2000)),
    build(3000, () => any(random, 20000, 10)),
    build(3000, () => any(random, 20000, 30)),
    build(50, () => any(random, 20000, 5000)),
  ]
}
