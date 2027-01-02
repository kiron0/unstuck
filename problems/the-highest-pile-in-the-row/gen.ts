function small(random: Random) {
  const n = random(1, 12)
  return `${n} ${random(1, n)} ${n + random(0, 3) * random(0, 25)}`
}

function large(random: Random) {
  const top = 1000000000
  const n = random(1, [10, 30000, 100000, top][random(0, 3)])
  const k = random(0, 3) ? random(1, n) : [1, n][random(0, 1)]
  return `${n} ${k} ${random(0, 1) ? random(n, top) : Math.min(top, n + random(0, 1000000))}`
}

function edges(random: Random) {
  const top = 1000000000
  const n = random(2, 500)
  return [
    "1 1 1",
    `1 1 ${top}`,
    "2 1 2",
    "2 2 3",
    "5 3 5",
    "5 3 6",
    "5 3 9",
    "5 1 15",
    "5 1 14",
    `${top} 1 ${top}`,
    `${top} 500000000 ${top}`,
    `${top / 2} 1 ${top}`,
    `${top / 2} ${top / 4} ${top}`,
    `44720 1 ${top}`,
    `44721 44721 ${top}`,
    `${n} ${random(1, n)} ${n + random(0, 4000)}`,
  ]
}
