const top = 1000000000

function build(questions: number[][]) {
  return [questions.length, ...questions.map((question) => question.join(" "))].join("\n")
}

function pair(random: Random, most: number, gap: number) {
  const a = random(0, most)
  return [a, Math.min(most, a + random(0, gap))]
}

function small(random: Random) {
  const most = random(0, 1) ? 40 : top
  return build(Array.from({ length: random(1, 8) }, () => pair(random, most, random(1, 40))))
}

function large(random: Random) {
  return build(Array.from({ length: 100000 }, () => pair(random, top, 2 ** random(0, 29))))
}

function edges(random: Random) {
  return [
    build([[0, 0]]),
    build([[0, top]]),
    build([[top, top]]),
    build([[536870911, 536870912], [536870912, 1000000000], [536870912, 536870913]]),
    build(Array.from({ length: 100000 }, () => [0, 536870911])),
    build(Array.from({ length: 1000 }, () => pair(random, top, 3))),
  ]
}
