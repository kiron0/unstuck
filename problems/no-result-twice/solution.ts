function solve(input: string) {
  const [, ...cards] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const results = cards.map(([a, b]) => [a + b, a - b, a * b])
  const owner = new Map<number, number>()

  function findResult(card: number, asked: Set<number>): boolean {
    for (const result of results[card]) {
      if (asked.has(result)) continue
      asked.add(result)
      const other = owner.get(result)
      if (other === undefined || findResult(other, asked)) {
        owner.set(result, card)
        return true
      }
    }
    return false
  }

  return cards.filter((_, card) => findResult(card, new Set())).length
}
