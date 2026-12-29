function build(random: Random, n: number, q: number, most: number) {
  const friends = Array.from({ length: n }, () => random(1, n))
  const questions = Array.from({ length: q }, () => `${random(1, n)} ${random(0, most)}`)
  return `${n} ${q}\n${friends.join(" ")}\n${questions.join("\n")}`
}

function ring(random: Random, n: number, q: number, step: number, k: (i: number) => number) {
  const friends = Array.from({ length: n }, (_, i) => ((i + step) % n) + 1)
  return `${n} ${q}\n${friends.join(" ")}\n${Array.from({ length: q }, (_, i) => `${random(1, n)} ${k(i)}`).join("\n")}`
}

function small(random: Random) {
  return build(random, random(1, 8), random(1, 6), [3, 12, 1000000000][random(0, 2)])
}

function large(random: Random) {
  return ring(random, 100000, 100000, 7, () => random(900000000, 1000000000))
}

function edges(random: Random) {
  const billion = () => 1000000000
  return [
    "1 1\n1\n1 0",
    "1 1\n1\n1 1000000000",
    "2 2\n2 1\n1 999999999\n1 1000000000",
    "3 3\n2 3 1\n1 2\n2 2\n3 2",
    "3 1\n3 1 2\n1 536870912",
    ring(random, 1000, 1000, 1, billion),
    ring(random, 100000, 100000, 99999, billion),
    ring(random, 99999, 100000, 2, (i) => i),
    ring(random, 1000, 1000, 0, billion),
    `100000 1\n1 ${Array.from({ length: 99999 }, (_, i) => i + 1).join(" ")}\n100000 99999`,
    build(random, 100000, 100000, 1000000000),
  ]
}
