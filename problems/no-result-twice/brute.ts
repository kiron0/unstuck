function solve(input: string) {
  const [[n], ...cards] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 8) throw new Error("Too many choices for this way")
  function most(card: number, used: number[]): number {
    if (card === n) return used.length
    const [a, b] = cards[card]
    const options = [a + b, a - b, a * b].filter((result) => !used.includes(result))
    return Math.max(most(card + 1, used), ...options.map((result) => most(card + 1, [...used, result])))
  }
  return most(0, [])
}
