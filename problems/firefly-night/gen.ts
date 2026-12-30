function range(random: Random, n: number, most: number) {
  const ends = [random(1, most), random(1, most)].sort((one, other) => one - other)
  return `${n} ${ends.join(" ")}`
}

function small(random: Random) {
  const n = random(1, 60)
  return range(random, n, random(1, n + 10))
}

function large() {
  return "999999999989 1 1000000000000"
}

function edges(random: Random) {
  const top = 1000000000000
  return [
    "1 1 1",
    "1 2 2",
    `${top} 1 ${top}`,
    `${top} 1 1`,
    `${top} ${top} ${top}`,
    `${top - 1} ${top} ${top}`,
    `${top} 1000000 1000000`,
    `${top} 999999 1000001`,
    `999998000001 999999 1999999`,
    `${top} 2 ${top / 2}`,
    range(random, random(1, top), top),
    range(random, random(1, 1000000), 1000000),
    range(random, random(1, top), 1000000),
    range(random, random(1, 100000), 200000),
  ]
}
