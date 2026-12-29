function build(callers: number[]) {
  return `${callers.length}\n${callers.join(" ")}`
}

function small(random: Random) {
  const most = [2, 5, 9, 1000000000][random(0, 3)]
  return build(Array.from({ length: random(1, 14) }, () => random(1, most)))
}

function large(random: Random) {
  return build(Array.from({ length: 200000 }, () => random(1, 150000)))
}

function edges(random: Random) {
  const list = (length: number, caller: (i: number) => number) => Array.from({ length }, (_, i) => caller(i))
  return [
    "1\n1",
    "2\n1000000000 1000000000",
    "3\n7 7 7",
    "5\n1 2 2 1 3",
    "6\n1 2 3 3 2 1",
    build(list(200000, () => 5)),
    build(list(200000, (i) => 1000000000 - i)),
    build(list(200000, (i) => (i < 100000 ? i + 1 : 200000 - i))),
    build(list(200000, (i) => (i < 100000 ? i + 1 : i - 99999))),
    build(list(200000, () => random(1, 1000))),
    build(list(1000, () => random(1, 700))),
  ]
}
