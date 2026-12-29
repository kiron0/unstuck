function build(random: Random, n: number, q: number, next: (point: number) => number, most: number, point = () => random(1, n)) {
  const flows = Array.from({ length: n - 1 }, (_, i) => next(i + 2))
  const events = Array.from({ length: q }, (_, i) => (i < q - 1 && random(0, 1) ? `+ ${point()} ${random(1, most)}` : `? ${point()}`))
  return `${n} ${q}\n${flows.join(" ")}\n${events.join("\n")}`
}

function small(random: Random) {
  const n = random(2, 9)
  const back = [1, 2, 9][random(0, 2)]
  return build(random, n, random(1, 12), (point) => random(Math.max(1, point - back), point - 1), [5, 1000000000][random(0, 1)])
}

function large(random: Random) {
  return build(random, 200000, 200000, (point) => random(Math.max(1, point - 50), point - 1), 1000000000)
}

function edges(random: Random) {
  const most = 1000000000
  return [
    "2 1\n1\n? 1",
    "2 3\n1\n+ 1 5\n? 2\n? 1",
    "3 4\n1 2\n+ 3 1000000000\n+ 2 1000000000\n? 2\n? 3",
    "4 5\n1 1 1\n+ 2 1\n+ 3 2\n+ 4 4\n? 3\n? 1",
    build(random, 1000, 1000, () => 1, most),
    build(random, 1000, 1000, (point) => point >> 1, most),
    build(random, 200000, 200000, (point) => point - 1, most, () => random(199000, 200000)),
    build(random, 200000, 200000, () => 1, most),
    build(random, 200000, 200000, (point) => (point % 2 ? point - 2 : point - 1), most),
    `200000 200000\n${Array.from({ length: 199999 }, (_, i) => (i + 2) >> 1).join(" ")}\n${"+ 199999 1000000000\n".repeat(199999)}? 1`,
  ]
}
