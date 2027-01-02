function solve(input: string) {
  const [, cards] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const left = new Map<number, number>()
  for (const card of cards) left.set(card, (left.get(card) ?? 0) + 1)
  const numbers = [...left.keys()].sort((a, b) => Math.abs(a) - Math.abs(b))
  let total = 0
  for (const number of numbers) {
    const count = left.get(number) ?? 0
    const pairs = number === 0 ? Math.floor(count / 2) : Math.min(count, left.get(2 * number) ?? 0)
    total += pairs
    left.set(2 * number, (left.get(2 * number) ?? 0) - pairs)
  }
  return total
}
