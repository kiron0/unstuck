function solve(input: string) {
  const [, k, ...requests] = input.trim().split(/\s+/).map(Number)

  const [oldest, newest] = [0, 1]
  const next = [newest, newest]
  const previous = [oldest, oldest]
  const link = (one: number, other: number) => {
    next[one] = other
    previous[other] = one
  }

  const books = [0, 0]
  const here = [false, false]
  const nodes = new Map<number, number>()
  let free = k
  const answers: number[] = []
  for (const book of requests) {
    if (!nodes.has(book)) nodes.set(book, books.push(book) - 1)
    const node = nodes.get(book)!
    answers.push(0)

    if (here[node]) link(previous[node], next[node])
    else if (free > 0) free--
    else {
      const leaving = next[oldest]
      link(oldest, next[leaving])
      here[leaving] = false
      answers[answers.length - 1] = books[leaving]
    }

    link(previous[newest], node)
    link(node, newest)
    here[node] = true
  }

  return answers.join("\n")
}
