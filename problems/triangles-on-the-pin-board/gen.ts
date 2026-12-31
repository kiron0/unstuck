function build(pins: number[][]) {
  return [pins.length, ...pins.map((pin) => pin.join(" "))].join("\n")
}

function scatter(random: Random, n: number, reach: number) {
  const seen = new Set<string>()
  const pins: number[][] = []
  while (pins.length < n) {
    const pin = [random(-reach, reach), random(-reach, reach)]
    if (seen.has(pin.join(" "))) continue
    seen.add(pin.join(" "))
    pins.push(pin)
  }
  return pins
}

function list(n: number, pin: (i: number) => number[]) {
  return Array.from({ length: n }, (_, i) => pin(i))
}

function small(random: Random) {
  const reach = [2, 4, 1000][random(0, 2)]
  return build(scatter(random, random(3, 12), reach))
}

function large(random: Random) {
  return build(scatter(random, 1000, 1000))
}

function edges(random: Random) {
  const circle: number[][] = []
  for (let x = -1000; x <= 1000; x++) {
    const y = Math.round(Math.sqrt(1000000 - x * x))
    if (circle.length < 998) circle.push([x, y], [x, -y - 1])
  }
  return [
    "3\n0 0\n1 1\n2 2",
    "3\n-1000 -1000\n1000 1000\n-1000 1000",
    "3\n-1000 -1000\n1000 1000\n-999 -1000",
    build(list(1000, (i) => [i - 500, 2 * i - 1000])),
    build(list(1000, (i) => [i - 500, 7])),
    build(list(1000, (i) => [(i % 32) - 16, Math.floor(i / 32) - 16])),
    build(list(1000, (i) => (i % 2 ? [i, 0] : [0, i + 1]).map((value) => value - 500))),
    build(circle),
    build(list(144, (i) => [i % 12, Math.floor(i / 12)])),
    build(scatter(random, 150, 1000)),
    build(scatter(random, 150, 9)),
  ]
}
