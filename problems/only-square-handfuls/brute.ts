function solve(input: string) {
  const [, piles] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (piles.some((pile) => pile > 3000)) throw new Error("Too many moves for this way")
  const known = new Map<number, number>()

  function move(pile: number): number {
    const before = known.get(pile)
    if (before !== undefined) return before
    let result = 0
    for (let root = 1; root * root <= pile; root++) {
      if (move(pile - root * root) === 0) {
        result = root * root
        break
      }
    }
    known.set(pile, result)
    return result
  }

  return piles.map(move).join(" ")
}
