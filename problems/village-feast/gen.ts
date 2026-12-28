function build(random: Random, n: number, people: number, longest: number, reach: number) {
  const crowd = Array.from({ length: n }, () => random(0, people))
  const paths = Array.from({ length: n - 1 }, (_, i) => `${i + 2} ${random(Math.max(1, i + 2 - reach), i + 1)} ${random(1, longest)}`)
  return `${n}\n${crowd.join(" ")}\n${paths.join("\n")}`
}

function small(random: Random) {
  return build(random, random(2, 9), random(1, 5), random(1, 6), random(1, 8))
}

function large(random: Random) {
  return build(random, 100000, 1000, 100, 5)
}
