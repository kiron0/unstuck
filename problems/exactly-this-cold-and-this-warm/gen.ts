function build(a: number, b: number, days: number[]) {
  return `${days.length} ${a} ${b}\n${days.join(" ")}`
}

function list(length: number, degrees: (i: number) => number) {
  return Array.from({ length }, (_, i) => degrees(i))
}

function small(random: Random) {
  const middle = random(-3, 3)
  const a = middle - random(0, 2)
  const b = middle + random(0, 2)
  return build(a, b, list(random(1, 20), () => random(a - (random(0, 4) ? 0 : 1), b + (random(0, 4) ? 0 : 1))))
}

function large(random: Random) {
  const a = random(-1000, 0)
  const b = random(0, 1000)
  const rare = random(2, 1000)
  return build(a, b, list(200000, () => (random(1, rare) === 1 ? random(-1000, 1000) : random(0, 9) ? random(a, b) : random(0, 1) ? a : b)))
}

function edges(random: Random) {
  const n = 200000
  return [
    build(5, 5, [5]),
    build(5, 5, [4]),
    build(5, 5, [5, 5]),
    build(1, 2, [1]),
    build(1, 2, [2, 1]),
    build(1, 2, [1, 3, 2]),
    build(-1000, 1000, [1000, 0, -1000]),
    build(7, 7, list(n, () => 7)),
    build(0, 1, list(n, (i) => i % 2)),
    build(0, 1, list(n, () => 0)),
    build(-5, 5, list(n, (i) => (i === 0 ? -5 : i === n - 1 ? 5 : 0))),
    build(-5, 5, list(n, (i) => (i % 3 === 0 ? -5 : i % 3 === 1 ? 5 : 6))),
    build(-2, 2, list(3000, () => random(-2, 2))),
  ]
}
