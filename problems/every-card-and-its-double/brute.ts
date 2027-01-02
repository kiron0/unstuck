function solve(input: string) {
  const [[n], cards] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 1500) throw new Error("Too many cards for this way")
  if (n > 10) {
    const sorted = [...cards].sort((a, b) => Math.abs(b) - Math.abs(a))
    const used = sorted.map(() => false)
    let total = 0
    sorted.forEach((card, i) => {
      if (used[i]) return
      const other = sorted.findIndex((value, j) => j > i && !used[j] && card === 2 * value)
      if (other === -1) return
      used[i] = used[other] = true
      total++
    })
    return total
  }
  function most(rest: number[]): number {
    if (rest.length < 2) return 0
    const [card, ...others] = rest
    let best = most(others)
    others.forEach((other, i) => {
      if (card === 2 * other || other === 2 * card) best = Math.max(best, 1 + most(others.filter((_, j) => j !== i)))
    })
    return best
  }
  return most(cards)
}
