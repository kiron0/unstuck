function build(events: number[][]) {
  return `${events.length}\n${events.map((event) => event.join(" ")).join("\n")}`
}

function mixed(random: Random, length: number, top: number, trucks: number) {
  const events = [[1, random(1, top), random(1, top)]]
  let left = events[0][2]
  while (events.length < length - 1) {
    if (left === 0 || random(1, 100) <= trucks) {
      const count = random(1, top)
      events.push([1, random(1, top), count])
      left += count
    } else {
      const count = random(0, 5) ? random(1, Math.min(left, top)) : random(1, left)
      events.push([2, count])
      left -= count
    }
  }
  if (left === 0) return build([...events.slice(0, -1), [2, events[events.length - 1][1]]])
  return build([...events, [2, random(1, left)]])
}

function small(random: Random) {
  return mixed(random, random(2, 20), random(1, 9), random(30, 70))
}

function large(random: Random) {
  return mixed(random, 200000, 1000000, random(20, 80))
}

function edges(random: Random) {
  const n = 200000
  const top = 1000000
  return [
    build([[1, 1, 1], [2, 1]]),
    build([[1, 5, 3], [1, 1, 2], [2, 1], [2, 1]]),
    build([[1, 5, 3], [2, 3], [1, 2, 2], [2, 2]]),
    build([[1, 7, 2], [1, 7, 2], [2, 3], [2, 1]]),
    build([[1, top, top], [2, top]]),
    build([...Array.from({ length: n - 1 }, () => [1, top, top]), [2, (n - 1) * top]]),
    build([...Array.from({ length: n - 1 }, (_, i) => [1, i + 1, 1]), [2, n - 1]]),
    build([[1, 3, n], ...Array.from({ length: n - 1 }, () => [2, 1])]),
    build(Array.from({ length: n }, (_, i) => (i % 2 ? [2, top] : [1, i + 1, top]))),
    build(Array.from({ length: n }, (_, i) => (i < n / 2 ? [1, i + 1, 2] : [2, 2]))),
    mixed(random, 1000, 90, 50),
  ]
}
