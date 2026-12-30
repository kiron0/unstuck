function build(flags: number[]) {
  return `${flags.length}\n${flags.join(" ")}`
}

function line(random: Random, n: number, most: number) {
  return build(Array.from({ length: n }, () => random(1, most)))
}

function small(random: Random) {
  return line(random, random(1, 11), random(1, 5))
}

function large(random: Random) {
  return line(random, 200000, 1000)
}

function edges(random: Random) {
  const n = 200000
  return [
    build([1000000000]),
    build(Array.from({ length: n }, () => 7)),
    build(Array.from({ length: n }, (_, i) => i + 1)),
    build(Array.from({ length: n }, (_, i) => (i % 2) + 1)),
    line(random, n, 2),
    line(random, n, 1000000000),
    line(random, 16, 3),
  ]
}
