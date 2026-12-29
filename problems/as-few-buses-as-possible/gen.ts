function build(random: Random, n: number, p: number, far: number, day: number, longest: number) {
  const table = Array.from({ length: p }, (_, x) => Array.from({ length: p }, (_, y) => (x === y ? 0 : random(1, far))))
  for (let m = 0; m < p; m++) {
    for (let x = 0; x < p; x++) {
      for (let y = 0; y < p; y++) table[x][y] = Math.min(table[x][y], table[x][m] + table[m][y])
    }
  }
  const trips = Array.from({ length: n }, () => {
    const leave = random(0, day - 1)
    return `${leave} ${Math.min(day, leave + random(1, longest))} ${random(1, p)} ${random(1, p)}`
  })
  return `${n} ${p}\n${table.map((line) => line.join(" ")).join("\n")}\n${trips.join("\n")}`
}

function small(random: Random) {
  return build(random, random(1, 7), random(1, 4), random(1, 6), random(8, 30), random(1, 6))
}

function large(random: Random) {
  return build(random, 500, 20, 60, 10000, 60)
}

function edges(random: Random) {
  const line = (n: number, trip: (i: number) => string) => `${n} 1\n0\n${Array.from({ length: n }, (_, i) => trip(i)).join("\n")}`
  return [
    "1 1\n0\n0 1 1 1",
    line(500, (i) => `${i} ${i + 1} 1 1`),
    line(500, () => "0 10000 1 1"),
    line(500, (i) => `${2 * (i >> 1)} ${2 * (i >> 1) + 2} 1 1`),
    line(500, (i) => `${(i * 7) % 499} ${((i * 7) % 499) + 250} 1 1`),
    build(random, 500, 20, 1000, 10000, 400),
    build(random, 500, 20, 1000, 3000, 20),
    build(random, 500, 2, 1, 10000, 10),
    build(random, 9, 3, 5, 30, 5),
    build(random, 9, 5, 8, 60, 6),
    build(random, 9, 2, 3, 40, 9),
  ]
}
