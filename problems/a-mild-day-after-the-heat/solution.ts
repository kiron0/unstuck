function hasMildDay(book: number[]) {
  const waiting: number[] = []
  let mild = -Infinity
  for (const degrees of book.reverse()) {
    if (degrees < mild) return true
    while (waiting.length && waiting[waiting.length - 1] < degrees) mild = waiting.pop()!
    waiting.push(degrees)
  }
  return false
}

function solve(input: string) {
  const [, ...lines] = input.trim().split("\n")
  const books = lines.filter((_, i) => i % 2 === 1).map((line) => line.split(" ").map(Number))

  return books.map((book) => (hasMildDay(book) ? "yes" : "no")).join("\n")
}
