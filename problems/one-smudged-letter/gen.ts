function text(length: number, letter: (i: number) => number) {
  return Array.from({ length }, (_, i) => String.fromCharCode(97 + letter(i))).join("")
}

function small(random: Random) {
  const most = random(1, 2)
  const diary = text(random(1, 16), () => Number(random(0, 3) === 0) * random(1, most))
  const size = random(1, Math.min(8, diary.length))
  const start = random(0, diary.length - size)
  const word = random(0, 1) ? diary.slice(start, start + size) : text(size, () => random(0, most))
  return `${word}\n${diary}`
}

function large(random: Random) {
  return `${text(3, () => random(0, 1))}\n${text(200000, () => random(0, 1))}`
}

function edges(random: Random) {
  const n = 200000
  const same = text(n, () => 0)
  const rare = text(n, (i) => Number(i % 60000 === 59999))
  const flecks = text(1500, () => Number(random(0, 40) === 0))
  return [
    "a\na",
    "a\nb",
    "ab\nba",
    `a\n${text(n, () => random(0, 25))}`,
    `${same}\n${same}`,
    `${same.slice(0, n / 2)}\n${same}`,
    `${same.slice(0, n / 4)}b${same.slice(0, n / 4)}\n${same}`,
    `${same.slice(0, 50000)}\n${rare}`,
    `${text(n / 2, (i) => i % 2)}\n${text(n, (i) => i % 2)}`,
    `${same.slice(0, 40)}\n${flecks}`,
    `${flecks.slice(300, 340)}\n${flecks}`,
    `${flecks.slice(100, 1200)}\n${flecks}`,
  ]
}
