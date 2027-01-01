function solve(input: string) {
  const [numbers, word, ...levers] = input.trim().split("\n")
  const [n] = numbers.split(" ").map(Number)
  if (n > 7) throw new Error("The word is too long for this way")
  const pairs = levers.map((lever) => lever.split(" ").map((place) => Number(place) - 1))
  const seen = new Set([word])
  for (const now of seen) {
    for (const [a, b] of pairs) {
      const letters = [...now]
      ;[letters[a], letters[b]] = [letters[b], letters[a]]
      seen.add(letters.join(""))
    }
  }
  return [...seen].sort()[0]
}
