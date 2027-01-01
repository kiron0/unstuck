function solve(input: string) {
  const [[n], ...pins] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 9) throw new Error("Too many orders for this way")
  const known = new Map<number, number>()

  function most(board: number): number {
    const before = known.get(board)
    if (before !== undefined) return before
    const left = pins.map((_, i) => i).filter((i) => (board >> i) & 1)
    let best = 0
    for (const i of left) {
      const shares = left.some((j) => j !== i && (pins[i][0] === pins[j][0] || pins[i][1] === pins[j][1]))
      if (shares) best = Math.max(best, 1 + most(board ^ (1 << i)))
    }
    known.set(board, best)
    return best
  }

  return most((1 << n) - 1)
}
