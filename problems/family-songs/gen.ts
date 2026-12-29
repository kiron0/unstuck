function build(n: number, song: (i: number) => number, parent: (person: number) => number) {
  const songs = Array.from({ length: n }, (_, i) => song(i))
  const parents = Array.from({ length: n - 1 }, (_, i) => parent(i + 2))
  return `${n}\n${songs.join(" ")}\n${parents.join(" ")}`
}

function small(random: Random) {
  const most = [2, 6, 1000000000][random(0, 2)]
  const reach = random(1, 9)
  return build(random(2, 10), () => random(1, most), (person) => random(Math.max(1, person - reach), person - 1))
}

function large(random: Random) {
  return build(200000, () => random(1, 100000), (person) => random(Math.max(1, person - 5), person - 1))
}

function edges(random: Random) {
  const n = 200000
  return [
    "2\n1 1\n1",
    "2\n1 1000000000\n1",
    "3\n1 2 3\n1 2",
    build(n, (i) => i + 1, (person) => person - 1),
    build(n, (i) => i + 1, () => 1),
    build(n, (i) => i + 1, (person) => person >> 1),
    build(n, () => 7, (person) => person - 1),
    build(n, () => random(1, 1000000000), (person) => (person % 2 ? person - 2 : Math.max(1, person - 1))),
    build(900, () => random(1, 40), (person) => random(1, person - 1)),
    build(900, () => random(1, 400), (person) => random(Math.max(1, person - 3), person - 1)),
  ]
}
