function build(first: number[], second: number[]) {
  return `${first.length} ${second.length}\n${first.join(" ")}\n${second.join(" ")}`
}

function list(length: number, height: (i: number) => number) {
  return Array.from({ length }, (_, i) => height(i))
}

function small(random: Random) {
  const most = [3, 7, 15][random(0, 2)]
  return build(list(random(1, 11), () => random(1, most)), list(random(1, 12), () => random(1, most)))
}

function large(random: Random) {
  return build(list(2000, () => random(1, 1500)), list(2000, () => random(1, 1500)))
}

function edges(random: Random) {
  const n = 2000
  const top = 1000000000
  return [
    "1 1\n7\n7",
    "1 1\n7\n8",
    "2 2\n5 5\n5 5",
    "2 2\n1 2\n2 1",
    build(list(n, (i) => top - n + i + 1), list(n, (i) => top - n + i + 1)),
    build(list(n, (i) => i + 1), list(n, (i) => n - i)),
    build(list(n, (i) => n - i), list(n, (i) => n - i)),
    build(list(n, (i) => (i % 40) + 1), list(n, (i) => (i % 41) + 1)),
    build(list(n, () => random(1, top)), list(n, () => random(1, top))),
    build(list(n, (i) => i + random(1, 60)), list(n, (i) => i + random(1, 60))),
    build([5], list(n, (i) => i + 1)),
    build(list(n, (i) => i + 1), [777]),
    build(list(300, () => random(1, 20)), list(n, () => random(1, 20))),
  ]
}
