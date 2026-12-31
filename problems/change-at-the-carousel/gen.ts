function build(notes: number[]) {
  return `${notes.length}\n${notes.join(" ")}`
}

function line(random: Random, n: number, fives: number, tens: number) {
  return build(Array.from({ length: n }, () => {
    const dice = random(1, 100)
    return dice <= fives ? 5 : dice <= fives + tens ? 10 : 20
  }))
}

function small(random: Random) {
  const notes = Array.from({ length: random(1, 14) }, () => [5, 5, 5, 10, 10, 20][random(0, 5)])
  return build(random(0, 3) ? [5, 5, 5, ...notes] : notes)
}

function large(random: Random) {
  return line(random, 200000, 62, 20)
}

function edges(random: Random) {
  const n = 200000
  const list = (note: (i: number) => number) => Array.from({ length: n }, (_, i) => note(i))
  return [
    "1\n5",
    "1\n10",
    "1\n20",
    "4\n5 5 5 20",
    build(list(() => 5)),
    build(list((i) => (i < n / 2 ? 5 : 10))),
    build(list((i) => (i < 150000 ? 5 : 20))),
    build(list((i) => [5, 10, 5, 5, 5, 20, 10, 5][i % 8])),
    line(random, 2000, 60, 22),
    line(random, 3000, 70, 10),
  ]
}
