function solve(input: string) {
  const [[n], plan] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 12) throw new Error("Too many boats for this way")
  let farthest = 0
  const search = (canal: number[], arrived: number, left: number): string | null => {
    farthest = Math.max(farthest, left)
    if (left === n) return ""
    if (canal.length && canal[canal.length - 1] === plan[left]) {
      const rest = search(canal.slice(0, -1), arrived, left + 1)
      if (rest !== null) return `o${rest}`
    }
    if (arrived === n) return null
    const rest = search([...canal, arrived + 1], arrived + 1, left)
    return rest === null ? null : `i${rest}`
  }
  return search([], 0, 0) ?? plan[farthest]
}
