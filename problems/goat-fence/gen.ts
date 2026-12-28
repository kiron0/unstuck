function build(random: Random, n: number, reach: number) {
  const posts = new Set<string>()
  while (posts.size < n) posts.add(`${random(-reach, reach)} ${random(-reach, reach)}`)
  return `${n}\n${[...posts].join("\n")}`
}

function small(random: Random) {
  return build(random, random(3, 9), random(1, 4))
}

function large(random: Random) {
  return build(random, 100000, 1000000)
}

function edges() {
  const list = (n: number, post: (i: number) => string) => `${n}\n${Array.from({ length: n }, (_, i) => post(i)).join("\n")}`
  const sides = [(i: number) => `${i} 0`, (i: number) => `25000 ${i}`, (i: number) => `${25000 - i} 25000`, (i: number) => `0 ${25000 - i}`]
  return [
    "3\n0 0\n1 0\n0 1",
    "3\n-1000000 -1000000\n1000000 1000000\n0 0",
    "4\n-1000000 -1000000\n1000000 1000000\n-1000000 1000000\n1000000 -1000000",
    "4\n2 0\n0 0\n1 0\n1 1",
    list(100000, (i) => `${i - 50000} 7`),
    list(100000, (i) => `7 ${50000 - i}`),
    list(100000, (i) => `${i - 50000} ${2 * i - 100000}`),
    list(100000, (i) => sides[i % 4](i >> 2)),
    list(2001, (i) => `${i - 1000} ${(i - 1000) ** 2}`),
  ]
}
