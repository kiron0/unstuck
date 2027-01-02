function build(days: number[]) {
  return `${days.length}\n${days.join(" ")}`
}

function list(length: number, warmth: (i: number) => number) {
  return Array.from({ length }, (_, i) => warmth(i))
}

function small(random: Random) {
  const top = random(1, 25)
  return build(list(random(1, 30), () => random(0, top)))
}

function large(random: Random) {
  return build(list(200000, () => random(0, 1000000000)))
}

function edges(random: Random) {
  const n = 200000
  return [
    build([0]),
    build([1, 2]),
    build([1, 2, 3]),
    build([3, 2, 1]),
    build([30, 10, 50, 20]),
    build([5, 5, 5, 6, 5, 6]),
    build([0, 1000000000, 1000000000]),
    build(list(n, () => 7)),
    build(list(n, (i) => i)),
    build(list(n, (i) => n - i)),
    build(list(n, (i) => (i < n - 2 ? n - i : 1000000000))),
    build(list(n, (i) => (i % 2 ? 1000000 - i : i))),
    build(list(n, (i) => (i * 7919) % 1000)),
    build(list(1200, () => random(0, 300))),
  ]
}
