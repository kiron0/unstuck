function solve(input: string) {
  const [n, k, ...requests] = input.trim().split(/\s+/).map(Number)
  if (n > 3000) throw new Error("Too many requests for this way")
  const last = new Map<number, number>()
  return requests
    .map((book, time) => {
      let leaving = 0
      if (!last.has(book) && last.size === k) {
        leaving = [...last].reduce((one, other) => (other[1] < one[1] ? other : one))[0]
        last.delete(leaving)
      }
      last.set(book, time)
      return leaving
    })
    .join("\n")
}
