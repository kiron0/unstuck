function build(boxes: number[]) {
  return `${boxes.length}\n${boxes.join(" ")}`
}

function row(random: Random, n: number, most: number) {
  return Array.from({ length: n }, () => random(0, most))
}

function fair(random: Random, n: number, most: number) {
  const left = row(random, n, most)
  const right = row(random, n, most)
  const gap = left.reduce((sum, box) => sum + box, 0) - right.reduce((sum, box) => sum + box, 0)
  if (gap > 0) right.push(...spread(gap))
  if (gap < 0) left.push(...spread(-gap))
  return build([...left, random(0, most), ...right])
}

function spread(amount: number) {
  const top = 1000000000
  return [...Array.from({ length: Math.floor(amount / top) }, () => top), amount % top]
}

function small(random: Random) {
  return random(0, 1) ? fair(random, random(0, 4), random(0, 6)) : build(row(random, random(1, 8), random(0, 3)))
}

function large(random: Random) {
  return fair(random, 90000, 1000000000)
}

function edges(random: Random) {
  const top = 1000000000
  return [
    build([7]),
    build([0, top]),
    build([top, 0]),
    build(Array.from({ length: 200000 }, () => 0)),
    build(Array.from({ length: 199999 }, () => top)),
    build([...Array.from({ length: 199999 }, () => 0), top]),
    fair(random, 900, 50),
  ]
}
