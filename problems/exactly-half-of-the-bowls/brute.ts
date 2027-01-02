function solve(input: string) {
  const bowls = input.trim().split("\n")[1].split(" ").map(Number)
  if (bowls.length > 6 || bowls.reduce((product, cherries) => product * (cherries + 1), 1) > 1500) throw new Error("Too many positions for this way")
  const known = new Map<string, boolean>()
  function wins(position: number[]): boolean {
    const key = [...position].sort((a, b) => a - b).join(" ")
    const old = known.get(key)
    if (old !== undefined) return old
    function turn(bowl: number, left: number, next: number[]): boolean {
      if (bowl === position.length) return left === 0 && !wins(next)
      if (turn(bowl + 1, left, [...next, position[bowl]])) return true
      if (left === 0) return false
      for (let rest = 0; rest < position[bowl]; rest++) if (turn(bowl + 1, left - 1, [...next, rest])) return true
      return false
    }
    const result = turn(0, position.length / 2, [])
    known.set(key, result)
    return result
  }
  return wins(bowls) ? 1 : 2
}
