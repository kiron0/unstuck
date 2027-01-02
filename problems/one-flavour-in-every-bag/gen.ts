function build(jars: number[], wishes: number[]) {
  return `${jars.length} ${wishes.length}\n${jars.join(" ")}\n${wishes.join(" ")}`
}

function list(length: number, value: (i: number) => number) {
  return Array.from({ length }, (_, i) => value(i))
}

function small(random: Random) {
  const top = random(2, 20)
  return build(list(random(1, 4), () => random(1, top)), list(random(1, 6), () => random(1, Math.ceil(top / random(1, 3)))))
}

function large(random: Random) {
  const top = random(300000, 1000000)
  return build(list(50, () => random(1, top)), list(10, () => random(Math.floor(top / 2), 1000000)))
}

function edges(random: Random) {
  return [
    build([1], [1]),
    build([1], [2]),
    build([2], [2, 2]),
    build([7, 8], [4, 4, 5, 2]),
    build([6, 6], [3, 3, 2, 2, 2]),
    build([10, 9], [5, 5, 4, 3, 2]),
    build([1, 1, 1], [2, 2, 2]),
    build([1000000], list(10, () => 100000)),
    build([999999], list(10, () => 100000)),
    build(list(50, () => 1000000), list(10, () => 1000000)),
    build(list(50, () => 1), list(10, () => 1)),
    build([27, 28], list(10, (i) => i + 1)),
    build(list(3, () => 18), list(10, (i) => i + 1)),
    build(list(50, () => random(1, 1000)), list(10, () => random(500, 1000))),
    build([30, 20, 10, 5, 40], list(7, () => random(8, 20))),
  ]
}
