function build(names: number[]) {
  return `${names.length}\n${names.join(" ")}`
}

function shuffle(random: Random, names: number[]) {
  for (let i = names.length - 1; i > 0; i--) {
    const j = random(0, i)
    ;[names[i], names[j]] = [names[j], names[i]]
  }
  return names
}

function vote(random: Random, n: number, votes: number, most: number) {
  const winner = random(1, most)
  return build(shuffle(random, Array.from({ length: n }, (_, i) => (i < votes ? winner : random(1, most)))))
}

function small(random: Random) {
  const n = random(1, 11)
  return vote(random, n, random(0, Math.floor(n / 2) + 1), [2, 4, 1000000000][random(0, 2)])
}

function large(random: Random) {
  return vote(random, 300000, 150001, 1000000000)
}

function edges(random: Random) {
  const list = (length: number, name: (i: number) => number) => Array.from({ length }, (_, i) => name(i))
  return [
    "1\n1000000000",
    "2\n1 2",
    "2\n3 3",
    "3\n1 2 3",
    "4\n5 5 6 6",
    "5\n1 1 2 2 2",
    build(list(300000, () => 9)),
    build(list(300000, (i) => (i % 2) + 1)),
    build(list(299999, (i) => (i % 2) + 1)),
    build(list(300000, (i) => i + 1)),
    vote(random, 300000, 150000, 1000000000),
    vote(random, 2000, 900, 3),
  ]
}
