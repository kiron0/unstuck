function build(n: number, k: number, degrees: (i: number) => number) {
  return `${n} ${k}\n${Array.from({ length: n }, (_, i) => degrees(i)).join(" ")}`
}

function small(random: Random) {
  const most = random(1, 20)
  return build(random(1, 12), random(1, random(1, 8)), () => random(1, most))
}

function large(random: Random) {
  return build(200000, 1000, () => random(1, 200000))
}

function edges(random: Random) {
  const n = 200000
  const top = 200000
  return [
    "1 1\n1",
    `1 ${top}\n${top}`,
    "3 1\n5 5 5",
    build(n, 1, (i) => i + 1),
    build(n, top, (i) => i + 1),
    build(n, top, (i) => n - i),
    build(n, top, () => top),
    build(n, 1, (i) => (i % 2 ? i + 1 : n - i)),
    build(n, 5, (i) => Math.min(top, Math.max(1, i + random(-20, 20)))),
    build(n, 99999, () => random(1, top)),
    build(2500, 30, () => random(1, 600)),
    build(2500, 3000, () => random(1, top)),
    build(2500, 7, (i) => 5 * i + random(1, 40)),
    build(2500, 2, () => random(1, 50)),
  ]
}
