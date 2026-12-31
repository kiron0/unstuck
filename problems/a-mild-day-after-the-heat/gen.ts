function build(books: number[][]) {
  return [books.length, ...books.flatMap((book) => [book.length, book.join(" ")])].join("\n")
}

function list(n: number, degrees: (i: number) => number) {
  return Array.from({ length: n }, (_, i) => degrees(i))
}

function falling(random: Random, n: number, extra: boolean) {
  const book: number[] = []
  let top = 900000000
  while (book.length < n) {
    const size = Math.min(n - book.length, random(1, 5))
    const start = top - 10 * size
    for (let i = 0; i < size; i++) book.push(start + 10 * i)
    top = start - random(1, 50)
  }
  if (extra) book[n - 1] = book[n - 3] + 1
  return book
}

function small(random: Random) {
  return build(list(random(1, 5), (i) => i).map(() => {
    const n = random(1, 6)
    const most = random(1, 6)
    return list(n, () => random(-most, most))
  }))
}

function large(random: Random) {
  return build(list(10, (i) => i).map((i) => falling(random, 100000, i % 3 === 0)))
}

function edges(random: Random) {
  const n = 100000
  const top = 1000000000
  return [
    "1\n1\n0",
    "1\n2\n5 -5",
    "2\n3\n-1000000000 1000000000 999999999\n3\n-1000000000 1000000000 -1000000000",
    build(list(10, (i) => i).map(() => list(n, (i) => i))),
    build(list(10, (i) => i).map(() => list(n, (i) => -i))),
    build(list(10, (i) => i).map(() => list(n, () => 7))),
    build([[-top, ...list(n - 1, (i) => top - i)], [...list(n - 1, (i) => i), n - 3], [...list(n - 1, (i) => 2 * i), 2 * n - 5]]),
    build([[...list(n - 3, (i) => -i), -top, top, 5], [...list(n - 3, (i) => -i), -top, top, top]]),
    build(list(10, (i) => i).map(() => list(200, () => random(-3, 3)))),
    build(list(10, (i) => i).map((i) => falling(random, 150 + i, i % 2 === 0))),
    build(list(10, (i) => i).map(() => list(n, () => random(-top, top)))),
  ]
}
