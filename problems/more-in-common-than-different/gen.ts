function build(boxes: number[]) {
  return `${boxes.length}\n${boxes.join(" ")}`
}

function list(length: number, box: (i: number) => number) {
  return Array.from({ length }, (_, i) => box(i))
}

function small(random: Random) {
  const top = random(0, 1) ? random(1, 40) : 1000000000
  return build(list(random(1, 20), () => random(1, top)))
}

function large(random: Random) {
  return build(list(200000, () => Math.max(1, Math.floor(random(1, 1000000000) / 2 ** random(0, 29)))))
}

function edges(random: Random) {
  const n = 200000
  return [
    build([1]),
    build([1, 1]),
    build([4, 6]),
    build([7, 8]),
    build([1, 2, 3]),
    build([536870911, 536870912, 536870913]),
    build([268435455, 268435456, 536870911]),
    build([1000000000, 999999999]),
    build(list(n, () => 1000000000)),
    build(list(n, () => 1)),
    build(list(n, (i) => i + 1)),
    build(list(2000, () => random(1, 300))),
  ]
}
