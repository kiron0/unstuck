function hall(random: Random, h: number, w: number, empty: number) {
  const seats = Array.from({ length: h }, () => Array.from({ length: w }, () => (random(1, 100) <= empty ? "." : "BW"[random(0, 1)])))
  return build(seats)
}

function build(seats: string[][]) {
  return [`${seats.length} ${seats[0].length}`, ...seats.map((row) => row.join(""))].join("\n")
}

function small(random: Random) {
  const h = random(1, 4)
  const w = random(1, 4)
  const seats = Array.from({ length: h }, () => Array.from({ length: w }, () => "BW"[random(0, 1)]))
  for (let i = random(0, 10); i > 0; i--) seats[random(0, h - 1)][random(0, w - 1)] = "."
  return build(seats)
}

function large(random: Random) {
  return hall(random, 40, 40, 50)
}

function edges(random: Random) {
  const draw = (seat: (r: number, c: number) => string) => build(Array.from({ length: 40 }, (_, r) => Array.from({ length: 40 }, (_, c) => seat(r, c))))
  return [
    "1 1\n.",
    "1 1\nB",
    draw(() => "."),
    draw(() => "B"),
    draw((r) => (r === 0 ? "B" : r === 39 ? "B" : ".")),
    draw((r, c) => (c === 0 ? "BW"[r % 2] : c === 39 ? "BW"[r % 2] : ".")),
    hall(random, 40, 40, 80),
    hall(random, 40, 1, 60),
    hall(random, 40, 40, 0),
  ]
}
