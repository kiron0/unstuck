function build(questions: number[]) {
  return [questions.length, ...questions].join("\n")
}

function small(random: Random) {
  return build(Array.from({ length: random(1, 6) }, () => random(1, 60)))
}

function large(random: Random) {
  return build(Array.from({ length: 100000 }, () => random(1, 1000000)))
}

function edges(random: Random) {
  return [
    build([1]),
    build([1000000]),
    build([999983, 999982, 83829, 83830, 65536, 46341]),
    build(Array.from({ length: 60 }, (_, i) => i + 1)),
    build(Array.from({ length: 100000 }, (_, i) => i + 1)),
    build(Array.from({ length: 100000 }, (_, i) => 1000000 - i)),
    build(Array.from({ length: 100000 }, () => random(1, 3))),
  ]
}
