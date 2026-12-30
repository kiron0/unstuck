function solve(input: string) {
  const [[n, q], cards, ...questions] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n * q > 1000000) throw new Error("Too many cards for this way")
  return questions
    .map(([first, last]) => {
      const part = cards.slice(first - 1, last)
      const counts = new Map<number, number>()
      for (const card of part) counts.set(card, (counts.get(card) ?? 0) + 1)
      return [...counts.values()].reduce((sum, count) => sum + (count * (count - 1)) / 2, 0)
    })
    .join("\n")
}
