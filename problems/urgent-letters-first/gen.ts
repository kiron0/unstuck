function build(letters: number[]) {
  return `${letters.length}\n${letters.join(" ")}`
}

function row(random: Random, n: number, most: number) {
  return Array.from({ length: n }, () => random(1, most))
}

function small(random: Random) {
  return build(row(random, random(1, 10), random(1, 7)))
}

function large(random: Random) {
  return build(row(random, 200000, 1000000000))
}

function edges(random: Random) {
  const n = 200000
  return [
    build([1000000000]),
    build(Array.from({ length: n }, () => 3)),
    build(Array.from({ length: n }, (_, i) => i + 1)),
    build(Array.from({ length: n }, (_, i) => n - i)),
    build(row(random, n, 9)),
    build(row(random, 500, 9)),
    build(row(random, 500, 1000)),
  ]
}
