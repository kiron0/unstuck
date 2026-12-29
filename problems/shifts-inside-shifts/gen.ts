function build(shifts: number[][]) {
  return `${shifts.length}\n${shifts.map((shift) => shift.join(" ")).join("\n")}`
}

function scatter(random: Random, n: number, most: number, longest: number) {
  const shifts = new Map<number, number[]>()
  for (let tries = 0; shifts.size < n && tries < 20 * n; tries++) {
    const start = random(1, most - 1)
    const end = Math.min(most, start + random(1, longest))
    shifts.set(start * 1000003 + end, [start, end])
  }
  return build([...shifts.values()])
}

function small(random: Random) {
  const most = [4, 9, 30, 1000000000][random(0, 3)]
  return scatter(random, random(1, 9), most, random(1, most))
}

function large(random: Random) {
  return scatter(random, 200000, 1000000000, 100000000)
}

function edges(random: Random) {
  const M = 1000000000
  const list = (length: number, shift: (i: number) => number[]) => Array.from({ length }, (_, i) => shift(i))
  return [
    "1\n1 2",
    "2\n1 3\n1 2",
    "2\n1 3\n2 3",
    "3\n1 2\n2 3\n1 3",
    build(list(200000, (i) => [i + 1, M - i])),
    build(list(200000, (i) => [1, M - i])),
    build(list(200000, (i) => [i + 1, M])),
    build(list(200000, (i) => [i + 1, i + 2])),
    build(list(200000, (i) => [(i % 447) + 1, 1000 + Math.floor(i / 447)])),
    scatter(random, 1500, 100, 99),
    scatter(random, 1500, M, M - 1),
  ]
}
