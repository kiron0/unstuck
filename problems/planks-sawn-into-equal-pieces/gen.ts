function build(planks: number[]) {
  return `${planks.length}\n${planks.join(" ")}`
}

function list(length: number, plank: (i: number) => number) {
  return Array.from({ length }, (_, i) => plank(i))
}

function small(random: Random) {
  const top = random(1, 60)
  const factor = random(1, 4)
  return build(list(random(1, 9), () => factor * random(1, top)))
}

function large(random: Random) {
  const top = 200000
  const factor = random(1, 6)
  return build(list(random(1000, 200000), () => factor * random(1, Math.floor(top / factor))))
}

function edges(random: Random) {
  const top = 200000
  return [
    build([1]),
    build([top]),
    build([4, 8]),
    build([7]),
    build([6, 10]),
    build([12, 12, 12]),
    build([196560, 166320]),
    build([30030, 60060, 90090, 180180]),
    build(list(top, (i) => i + 1)),
    build(list(top, () => top)),
    build(list(top, (i) => top - (i % 2))),
    build(list(100000, (i) => 2 * i + 2)),
    build(list(66666, (i) => 3 * i + 3)),
    build(list(300, () => random(1, 5000))),
    build(list(300, () => 60 * random(1, 3333))),
  ]
}
