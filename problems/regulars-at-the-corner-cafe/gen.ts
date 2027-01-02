function build(guests: number[]) {
  return `${guests.length}\n${guests.join(" ")}`
}

function list(length: number, guest: (i: number) => number) {
  return Array.from({ length }, (_, i) => guest(i))
}

function small(random: Random) {
  const names = list(random(1, 6), () => random(1, 1000000000))
  return build(list(random(1, 40), () => names[random(0, names.length - 1)]))
}

function large(random: Random) {
  const names = list(random(5, 2000), () => random(1, 1000000000))
  return build(list(200000, () => names[random(0, names.length - 1)]))
}

function edges(random: Random) {
  const n = 200000
  return [
    build([1]),
    build([5, 5]),
    build([1, 1, 1, 1]),
    build([1, 1, 2]),
    build([2, 1, 1]),
    build([1, 2, 1, 1, 2, 2, 1]),
    build(list(n, () => 1000000000)),
    build(list(n, (i) => i + 1)),
    build(list(n, (i) => (i % 2) + 1)),
    build(list(n, (i) => (i < n / 2 ? 1 : 2))),
    build(list(n, (i) => (i < n / 2 ? 1 : i))),
    build(list(n, (i) => Math.floor(Math.sqrt(i)))),
    build(list(900, () => random(1, 20))),
  ]
}
