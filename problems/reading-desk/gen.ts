function build(k: number, requests: number[]) {
  return `${requests.length} ${k}\n${requests.join(" ")}`
}

function small(random: Random) {
  const most = [3, 6, 1000000000][random(0, 2)]
  return build(random(1, 5), Array.from({ length: random(1, 14) }, () => random(1, most)))
}

function large(random: Random) {
  return build(50000, Array.from({ length: 200000 }, () => random(1, 100000)))
}

function edges(random: Random) {
  const list = (length: number, book: (i: number) => number) => Array.from({ length }, (_, i) => book(i))
  return [
    "1 1\n1",
    "3 1\n5 5 5",
    "4 2\n1 2 1 3",
    "3 200000\n1000000000 1 1000000000",
    build(1, list(200000, (i) => (i % 2) + 1)),
    build(200000, list(200000, (i) => 1000000000 - i)),
    build(100000, list(200000, (i) => (i % 100001) + 1)),
    build(1000, list(200000, (i) => (i % 2 ? 1 : i + 2))),
    build(20, list(2000, () => random(1, 40))),
    build(300, list(3000, () => random(1, 500))),
  ]
}
