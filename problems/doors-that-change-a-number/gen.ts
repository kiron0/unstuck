function build(doors: number[]) {
  return `${doors.length}\n${doors.join(" ")}`
}

function row(random: Random, n: number, most: number, rest: number, zeros: number) {
  let size = 1
  return Array.from({ length: n }, () => {
    if (random(1, 1000) <= zeros) {
      size = 1
      return 0
    }
    const sign = random(0, 1) ? 1 : -1
    const value = random(1, 100) > rest ? random(1, most) : 1
    if (size * value > 1e15) return sign
    size *= value
    return sign * value
  })
}

function small(random: Random) {
  return build(row(random, random(1, 10), random(1, 9), random(0, 70), random(0, 1) * random(0, 400)))
}

function large(random: Random) {
  return build(row(random, 200000, 9, 60, 80))
}

function edges(random: Random) {
  return [
    build([-7]),
    build([0]),
    build([-1, 0, -1]),
    build([0, 0, 5]),
    build([...Array.from({ length: 7 }, () => 100), 10]),
    build([-100, ...Array.from({ length: 199998 }, () => 1), -100]),
    build(Array.from({ length: 200000 }, () => -1)),
    build(row(random, 200000, 100, 20, 0)),
    build(row(random, 900, 5, 50, 100)),
  ]
}
