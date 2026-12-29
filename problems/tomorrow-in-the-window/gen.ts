function build(numbers: number[]) {
  return `${numbers.length}\n${numbers.join(" ")}`
}

function some(random: Random, n: number, most: number) {
  return Array.from({ length: n }, () => random(1, most))
}

function falling(random: Random, front: number, n: number, most: number) {
  return build([...some(random, front, most), ...some(random, n - front, most).sort((one, other) => other - one)])
}

function small(random: Random) {
  const n = random(1, 7)
  return falling(random, random(0, n), n, random(1, 7))
}

function large(random: Random) {
  return falling(random, 3, 200000, 1000000)
}

function edges(random: Random) {
  const n = 200000
  return [
    "1\n1000000",
    "2\n1 1",
    "2\n1 2",
    "7\n1 2 2 2 2 2 2",
    "7\n2 2 2 1 1 1 1",
    "7\n1 7 6 5 4 3 2",
    build(Array.from({ length: n }, (_, i) => n - i)),
    build(Array.from({ length: n }, (_, i) => i + 1)),
    build(Array.from({ length: n }, () => 1000000)),
    build([5, ...Array.from({ length: n - 1 }, (_, i) => (i < 100000 ? 6 : 5))]),
    falling(random, 1, n, 3),
    falling(random, n / 2, n, 1000000),
  ]
}
