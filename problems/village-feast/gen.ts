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

function edges() {
  const n = 100000
  const list = (people: number, path: (i: number) => string) => `${n}\n${Array(n).fill(people).join(" ")}\n${Array.from({ length: n - 1 }, (_, i) => path(i + 2)).join("\n")}`
  return [
    "2\n0 0\n1 2 1",
    "2\n1 1\n2 1 100",
    "2\n0 1\n1 2 100",
    "3\n1 0 1\n1 2 5\n2 3 5",
    list(1000, (i) => `${i - 1} ${i} 100`),
    list(1000, (i) => `${i} ${i - 1} 1`),
    list(1000, (i) => `${n} ${i - 1} 100`),
    list(0, (i) => `${i >> 1} ${i} 100`),
  ]
}
