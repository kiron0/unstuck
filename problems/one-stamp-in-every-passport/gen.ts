function build(passports: number[]) {
  return `${passports.length}\n${passports.join(" ")}`
}

function list(length: number, stamps: (i: number) => number) {
  return Array.from({ length }, (_, i) => stamps(i))
}

function small(random: Random) {
  const top = 2 ** random(1, 30) - 1
  return build(list(random(1, 10), () => random(0, top) & random(0, top)))
}

function large(random: Random) {
  return build(list(200000, () => random(0, 2 ** 30 - 1)))
}

function edges(random: Random) {
  const n = 200000
  const top = 2 ** 30 - 1
  return [
    build([0]),
    build([1]),
    build([top]),
    build([2 ** 29, 2 ** 29, 1]),
    build([0, 0, 0]),
    build(list(30, (i) => 2 ** i)),
    build(list(n, () => 0)),
    build(list(n, () => top)),
    build(list(n, (i) => 2 ** (i % 30))),
    build(list(n, () => 2 ** 29)),
    build(list(n, () => top - 2 ** random(0, 29))),
  ]
}
