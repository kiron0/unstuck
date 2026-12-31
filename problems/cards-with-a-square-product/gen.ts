function build(cards: number[]) {
  return `${cards.length}\n${cards.join(" ")}`
}

function list(n: number, card: (i: number) => number) {
  return Array.from({ length: n }, (_, i) => card(i))
}

function small(random: Random) {
  const most = [6, 20, 120][random(0, 2)]
  return build(list(random(1, 9), () => random(1, most)))
}

function large(random: Random) {
  return build(list(200000, () => random(1, 120)))
}

function edges(random: Random) {
  const n = 200000
  const smooth = [2, 3, 5, 6, 8, 10, 12, 15, 18, 20, 24, 27, 30, 40, 45, 48, 50, 60, 72, 75, 80, 90, 96, 108, 120]
  return [
    "1\n1",
    "1\n120",
    "1\n113",
    "2\n113 113",
    build(list(120, (i) => i + 1)),
    build(list(n, () => 1)),
    build(list(n, () => 113)),
    build(list(n, (i) => [4, 9, 16, 25, 36, 49, 64, 81, 100][i % 9])),
    build(list(14, () => smooth[random(0, 24)])),
    build(list(14, () => random(1, 30))),
    build(list(n, () => smooth[random(0, 24)])),
  ]
}
