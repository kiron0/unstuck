function build(random: Random, line: number[]) {
  const people = line.map((height, i) => {
    let front = 0
    for (let j = 0; j < i; j++) if (line[j] >= height) front++
    return `${height} ${front}`
  })
  for (let i = people.length - 1; i > 0; i--) {
    const j = random(0, i)
    ;[people[i], people[j]] = [people[j], people[i]]
  }
  return [people.length, ...people].join("\n")
}

function some(random: Random, n: number, height: (i: number) => number) {
  return build(random, Array.from({ length: n }, (_, i) => height(i)))
}

function small(random: Random) {
  const most = random(1, 9)
  return some(random, random(1, 7), () => random(1, most))
}

function large(random: Random) {
  return some(random, 5000, () => random(1, 1000000))
}

function edges(random: Random) {
  return [
    "1\n1000000 0",
    "2\n5 1\n5 0",
    some(random, 5000, () => 170),
    some(random, 5000, (i) => i + 1),
    some(random, 5000, (i) => 5000 - i),
    some(random, 5000, (i) => (i % 2 ? i : 1000000 - i)),
    some(random, 5000, () => random(140, 200)),
    some(random, 1000, () => random(140, 200)),
    some(random, 1000, () => random(1, 1000000)),
    some(random, 1000, (i) => (i % 5) + 1),
  ]
}
