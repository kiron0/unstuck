function build(m: number, lanterns: number[]) {
  return `${lanterns.length} ${m}\n${lanterns.join(" ")}`
}

function list(length: number, count: (i: number) => number) {
  return Array.from({ length }, (_, i) => count(i))
}

function small(random: Random) {
  const top = random(1, 5)
  const lanterns = list(random(1, 3), () => random(0, top))
  lanterns[0] += random(0, 6)
  return build(random(1, 4), lanterns)
}

function large(random: Random) {
  return build(random(1, 1000), list(200000, () => random(0, 1000000000)))
}

function edges(random: Random) {
  const top = 1000000000
  return [
    build(1, [0]),
    build(1, [5]),
    build(3, [10]),
    build(1000, [top]),
    build(1, [3, 3, 3]),
    build(2, [0, 0, 7]),
    build(1000, [top, 999998]),
    build(1000, [top, 999999]),
    build(1000, [top, 1000000]),
    build(1000, list(200000, () => top)),
    build(1, [...list(199999, () => 1), top]),
    build(2, list(200000, () => 0)),
    build(random(1, 5), [random(50, 90), random(1, 10)]),
  ]
}
