function build(k: number, n: number | string, factors: number[], years: number[]) {
  return `${k} ${n}\n${factors.join(" ")}\n${years.join(" ")}`
}

function forest(random: Random, k: number, n: number | string, most: number) {
  const row = () => Array.from({ length: k }, () => random(0, most))
  return build(k, n, row(), row())
}

function small(random: Random) {
  return forest(random, random(1, 6), random(1, 60), [1, 3, 1000000][random(0, 2)])
}

function large(random: Random) {
  return forest(random, 200, `9${random(10000000, 99999999)}${random(100000000, 999999999)}`, 1000000)
}

function edges(random: Random) {
  const top = "1000000000000000000"
  const same = (value: number) => Array<number>(200).fill(value)
  return [
    build(1, 1, [0], [0]),
    build(1, top, [1000000], [1000000]),
    build(1, 2, [0], [7]),
    build(200, top, same(1000000), same(1000000)),
    build(200, "576460752303423488", same(1000000), same(999999)),
    build(200, top, [...same(0).slice(1), 1], Array.from({ length: 200 }, (_, i) => i)),
    forest(random, 200, 200, 1000000),
    forest(random, 200, 201, 1000000),
    forest(random, 200, 19999, 1000000),
    forest(random, 199, 4097, 1000000),
    forest(random, 3, top, 1000000),
  ]
}
