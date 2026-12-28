function build(random: Random, n: number, longest: number, reach: number) {
  const paths = Array.from({ length: n - 1 }, (_, i) => {
    const ends = [i + 2, random(Math.max(1, i + 2 - reach), i + 1)]
    return `${ends[random(0, 1)] === i + 2 ? ends.join(" ") : ends.reverse().join(" ")} ${random(1, longest)}`
  })
  return `${n}\n${paths.join("\n")}`
}

function small(random: Random) {
  return build(random, random(2, 10), random(1, 4), random(1, 9))
}

function large(random: Random) {
  return build(random, 100000, 1000, 5)
}

function edges(random: Random) {
  const n = 100000
  const list = (path: (i: number) => string) => `${n}\n${Array.from({ length: n - 1 }, (_, i) => path(i + 2)).join("\n")}`
  return [
    "2\n2 1 1000",
    "3\n1 2 1\n1 3 1",
    "4\n1 2 1\n1 3 1\n1 4 1",
    list((i) => `1 ${i} 1000`),
    list((i) => `${n} ${i - 1} 1`),
    list((i) => `${i - 1} ${i} 1000`),
    list((i) => `${i >> 1} ${i} 7`),
    build(random, n, 1, n),
  ]
}
