function build(lamps: number[][]) {
  return [lamps.length, ...lamps.map((lamp) => lamp.join(" "))].join("\n")
}

function scattered(random: Random, n: number, top: number) {
  const lamps = new Map<string, number[]>()
  while (lamps.size < n) {
    const lamp = [random(-top, top), random(-top, top)]
    lamps.set(lamp.join(" "), lamp)
  }
  return [...lamps.values()]
}

function line(n: number, lamp: (i: number) => number[]) {
  return Array.from({ length: n }, (_, i) => lamp(i))
}

function small(random: Random) {
  return build(scattered(random, random(1, 6), random(1, 8)))
}

function large(random: Random) {
  return build(scattered(random, 2000, 1000000))
}

function edges(random: Random) {
  const top = 1000000
  return [
    build([[7, 7]]),
    build([[-top, -top], [top, top]]),
    build([[0, 0], [5, 0], [10, 0]]),
    build([[0, 0], [1, 1], [0, 1], [1, 0]]),
    build(line(2000, (i) => [i * 1000 - top, 0])),
    build(line(2000, (i) => [(i * 7) % 2000, (i * 7) % 2000])),
    build(line(2000, (i) => [i % 50, Math.floor(i / 50)])),
    build(line(2000, (i) => [i % 2 ? top : -top, i])),
    build(scattered(random, 2000, 25)),
    build(scattered(random, 2000, 300)),
  ]
}
