function build(posts: number[]) {
  return `${posts.length}\n${posts.join(" ")}`
}

function row(random: Random, n: number, low: number, high: number) {
  return Array.from({ length: n }, () => random(low, high))
}

function small(random: Random) {
  const low = random(1, 3) > 1 ? 1 : 980
  return build(row(random, random(2, 12), low, low + random(0, 1) * 15 + random(0, 5)))
}

function large(random: Random) {
  return build(row(random, 5000, 1, 1000))
}

function edges(random: Random) {
  return [
    build([1, 1000]),
    build([1000, 1]),
    build([7, 7]),
    build(Array.from({ length: 1000 }, (_, i) => 1000 - i)),
    build(Array.from({ length: 5000 }, (_, i) => (i % 1000) + 1)),
    build(Array.from({ length: 5000 }, () => 1000)),
    build(row(random, 300, 1, 100)),
    build(row(random, 5000, 1, 2)),
  ]
}
