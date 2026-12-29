function shuffled(random: Random, n: number) {
  const list = Array.from({ length: n }, (_, i) => i + 1)
  for (let i = n - 1; i > 0; i--) {
    const j = random(0, i)
    ;[list[i], list[j]] = [list[j], list[i]]
  }
  return list
}

function build(line: number[]) {
  return `${line.length}\n${line.join(" ")}`
}

function small(random: Random) {
  return build(shuffled(random, random(1, 7)))
}

function large(random: Random) {
  return build(shuffled(random, 200000))
}

function edges(random: Random) {
  const n = 200000
  const list = (height: (i: number) => number) => Array.from({ length: n }, (_, i) => height(i))
  return [
    "1\n1",
    "2\n2 1",
    "3\n3 2 1",
    "4\n1 4 3 2",
    build(list((i) => i + 1)),
    build(list((i) => n - i)),
    build(list((i) => ((i + 1) % n) + 1)),
    build(list((i) => (i % 2 ? n - (i >> 1) : (i >> 1) + 1))),
    build(shuffled(random, 100)),
    build(shuffled(random, 101)),
  ]
}
