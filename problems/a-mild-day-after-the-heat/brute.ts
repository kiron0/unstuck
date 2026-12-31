function solve(input: string) {
  const [, ...lines] = input.trim().split("\n")
  const books = lines.filter((_, i) => i % 2 === 1).map((line) => line.split(" ").map(Number))
  if (books.some((book) => book.length > 200)) throw new Error("Too many days for this way")
  return books
    .map((book) => {
      const found = book.some((cold, i) =>
        book.some((hot, j) => j > i && hot > cold && book.some((mild, k) => k > j && mild > cold && mild < hot)))
      return found ? "yes" : "no"
    })
    .join("\n")
}
