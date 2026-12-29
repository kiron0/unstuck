function solve(input: string) {
  const [, ...steps] = input.trim().split(/\s+/).map(Number)
  if (steps.length > 5 || steps.some((barrels) => barrels > 5)) throw new Error("Too many positions for this way")
  const known = new Map<string, number>()
  const winning = (now: number[]) => {
    const key = now.join(" ")
    const old = known.get(key)
    if (old !== undefined) return old
    let moves = 0
    now.forEach((barrels, i) => {
      for (let rolled = 1; rolled <= barrels; rolled++) {
        const next = [...now]
        next[i] -= rolled
        if (i) next[i - 1] += rolled
        if (winning(next) === 0) moves++
      }
    })
    known.set(key, moves)
    return moves
  }
  return winning(steps)
}
