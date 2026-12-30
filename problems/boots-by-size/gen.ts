function build(boots: number[]) {
  return `${boots.length}\n${boots.join(" ")}`
}

function repeat(count: number, value: number) {
  return Array.from({ length: count }, () => value)
}

function small(random: Random) {
  const least = random(1, 6) === 1 ? 2 : 1
  const most = random(1, 6) === 1 ? 2 : 3
  return build(Array.from({ length: random(1, 8) }, () => random(least, most)))
}

function large(random: Random) {
  return build(Array.from({ length: 200000 }, () => random(1, 3)))
}

function edges(random: Random) {
  const third = 66666
  return [
    build([3]),
    build([2, 1]),
    build([2, 3, 1]),
    build([3, 1, 2]),
    build([2, 2, 3, 3, 1, 1]),
    build([3, 3, 1, 1, 2, 2, 2, 1]),
    build([...repeat(third, 2), ...repeat(third, 3), ...repeat(third, 1)]),
    build([...repeat(third, 3), ...repeat(third, 1), ...repeat(third, 2)]),
    build([...repeat(100000, 3), ...repeat(100000, 1)]),
    build(repeat(200000, 2)),
    build(Array.from({ length: 200000 }, () => (random(0, 9) ? 3 : random(1, 2)))),
  ]
}
