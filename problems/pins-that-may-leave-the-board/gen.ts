function build(pins: number[][]) {
  const different = [...new Map(pins.map((pin) => [pin.join(" "), pin])).values()]
  return [different.length, ...different.map((pin) => pin.join(" "))].join("\n")
}

function list(length: number, pin: (i: number) => number[]) {
  return Array.from({ length }, (_, i) => pin(i))
}

function small(random: Random) {
  const top = random(1, 9)
  return build(list(random(1, 8), () => [random(1, top), random(1, top)]))
}

function large(random: Random) {
  return build(list(100000, () => [random(1, 90000), random(1, 90000)]))
}

function edges(random: Random) {
  const n = 100000
  const top = 1000000000
  return [
    build([[1, 1]]),
    build([[top, 1], [1, top]]),
    build([[1, 2], [2, 1]]),
    build([[1, 1], [1, 2], [2, 1], [2, 2]]),
    build([[1, 2], [2, 3], [3, 4], [4, 5]]),
    build(list(n, (i) => [5, i + 1])),
    build(list(n, (i) => [i + 1, top])),
    build(list(n, (i) => [i + 1, i + 1])),
    build(list(n, (i) => [Math.floor(i / 2) + 1, Math.floor((i + 1) / 2) + 1])),
    build(list(n, (i) => [top - Math.floor(i / 2), top - Math.floor((i + 1) / 2)])),
    build(list(n, (i) => [(i % 300) + 1, Math.floor(i / 300) + 1])),
    build(list(n, () => [random(1, top), random(1, top)])),
    build(list(n, () => [random(1, 200000), random(1, 200000)])),
  ]
}
