function solve(input: string) {
  const wishes = input.trim()
  const n = wishes.length
  if (n <= 8) {
    const known = new Map<number, boolean>()
    const sides = [...wishes].map((wish, i) => (wish === "S" ? 1 << i : 0)).reduce((one, other) => one | other, 0)
    const seaWins = (left: number, turn: number): boolean => {
      if (!(left & ~sides)) return true
      if (!(left & sides)) return false
      const next = (turn + 1) % n
      if (!((left >> turn) & 1)) return seaWins(left, next)
      const key = left * n + turn
      const before = known.get(key)
      if (before !== undefined) return before
      const mine = ((sides >> turn) & 1) === 1
      let result = !mine
      for (let i = 0; i < n; i++) {
        if (i !== turn && (left >> i) & 1 && seaWins(left & ~(1 << i), next) === mine) result = mine
      }
      known.set(key, result)
      return result
    }
    return seaWins((1 << n) - 1, 0) ? "sea" : "mountains"
  }
  if (n > 3000) throw new Error("Too many people for this way")
  let table = [...wishes]
  while (table.includes("S") && table.includes("M")) {
    const [first, ...rest] = table
    const other = rest.findIndex((wish) => wish !== first)
    table = [...rest.slice(0, other), ...rest.slice(other + 1), first]
  }
  return table[0] === "S" ? "sea" : "mountains"
}
