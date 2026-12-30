function build(trees: number[]) {
  return `${trees.length}\n${trees.join(" ")}`
}

function row(random: Random, n: number, most: number) {
  return Array.from({ length: n }, () => random(1, most))
}

function small(random: Random) {
  return build(row(random, random(1, 12), random(1, 9)))
}

function large(random: Random) {
  return build(row(random, 200000, 1000000000))
}

function edges(random: Random) {
  const down = Array.from({ length: 200000 }, (_, i) => 1000000000 - i)
  return [
    build([1]),
    build([1000000000, 1000000000]),
    build(down),
    build([...down].reverse()),
    build(Array.from({ length: 200000 }, () => 4)),
    build(row(random, 200000, 2)),
    build(row(random, 2000, 60)),
  ]
}
