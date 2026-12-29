function build(l: number, stops: number[]) {
  return `${l} ${stops.length}\n${stops.join(" ")}`
}

function shuffle(random: Random, values: number[]) {
  for (let i = values.length - 1; i > 0; i--) {
    const j = random(0, i)
    ;[values[i], values[j]] = [values[j], values[i]]
  }
  return values
}

function pick(random: Random, l: number, n: number) {
  const places = new Set<number>()
  while (places.size < n) places.add(random(1, l - 1))
  return [...places]
}

function small(random: Random) {
  const l = [random(2, 12), random(2, 40), 1000000000][random(0, 2)]
  return build(l, pick(random, l, random(1, Math.min(l - 1, 9))))
}

function large(random: Random) {
  return build(1000000000, pick(random, 1000000000, 200000))
}

function edges(random: Random) {
  const M = 1000000000
  const list = (n: number, place: (i: number) => number) => Array.from({ length: n }, (_, i) => place(i))
  return [
    "2 1\n1",
    `${M} 1\n1`,
    `${M} 1\n${M - 1}`,
    "9 8\n8 7 6 5 4 3 2 1",
    "8 7\n4 2 6 1 3 5 7",
    build(200001, list(200000, (i) => i + 1)),
    build(M, list(200000, (i) => 5000 * (199999 - i) + 1)),
    build(200001, shuffle(random, list(200000, (i) => i + 1))),
    build(1001, shuffle(random, list(1000, (i) => i + 1))),
    build(M, pick(random, M, 1000)),
  ]
}
