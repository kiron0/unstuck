function solve(input: string) {
  const [[n], ...moves] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const left = new Int32Array(n + 1)
  const right = new Int32Array(n + 1)
  const size = new Int32Array(n + 1).fill(1)
  const rank = new Int32Array(n + 1)
  const mirrored = new Uint8Array(n + 1)
  size[0] = 0
  let seed = 7
  for (let book = 1; book <= n; book++) {
    seed = (seed * 48271) % 2147483647
    rank[book] = seed
  }

  const open = (book: number) => {
    if (!mirrored[book]) return
    const side = left[book]
    left[book] = right[book]
    right[book] = side
    mirrored[left[book]] ^= 1
    mirrored[right[book]] ^= 1
    mirrored[book] = 0
  }

  const count = (book: number) => {
    size[book] = size[left[book]] + size[right[book]] + 1
  }

  const cut = (book: number, first: number): [number, number] => {
    if (!book) return [0, 0]
    open(book)
    if (size[left[book]] >= first) {
      const [one, other] = cut(left[book], first)
      left[book] = other
      count(book)
      return [one, book]
    }
    const [one, other] = cut(right[book], first - size[left[book]] - 1)
    right[book] = one
    count(book)
    return [book, other]
  }

  const join = (one: number, other: number): number => {
    if (!one || !other) return one || other
    if (rank[one] > rank[other]) {
      open(one)
      right[one] = join(right[one], other)
      count(one)
      return one
    }
    open(other)
    left[other] = join(one, left[other])
    count(other)
    return other
  }

  let row = 0
  for (let book = 1; book <= n; book++) row = join(row, book)
  for (const [a, b] of moves) {
    const [start, end] = cut(row, b)
    const [before, part] = cut(start, a - 1)
    mirrored[part] ^= 1
    row = join(join(before, part), end)
  }

  const books: number[] = []
  const walk = (book: number) => {
    if (!book) return
    open(book)
    walk(left[book])
    books.push(book)
    walk(right[book])
  }
  walk(row)
  return books.join(" ")
}
