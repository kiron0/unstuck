function build(k: number, chapters: number[]) {
  return `${chapters.length} ${k}\n${chapters.join(" ")}`
}

function small(random: Random) {
  const most = [3, 20, 1000000000][random(0, 2)]
  return build(random(1, 9), Array.from({ length: random(1, 8) }, () => random(1, most)))
}

function large(random: Random) {
  return build(random(500, 1500), Array.from({ length: 200000 }, () => random(1, 1000000000)))
}

function edges(random: Random) {
  const list = (length: number, pages: (i: number) => number) => Array.from({ length }, (_, i) => pages(i))
  const M = 1000000000
  return [
    "1 1\n1",
    "1 200000\n1000000000",
    "3 3\n5 9 5",
    "4 1\n1 2 3 4",
    build(1, list(200000, () => M)),
    build(200000, list(200000, (i) => M - i)),
    build(100000, list(200000, () => M)),
    build(199999, list(200000, () => random(1, M))),
    build(2, list(200000, (i) => (i ? 1 : M))),
    build(5, list(14, () => random(1, 100))),
    build(4, list(14, () => random(1, M))),
  ]
}
