function solve(input: string) {
  const [m, rock, ...stones] = input.trim().split(/\s+/).map(Number)
  if (m > 8) throw new Error("Too many stones for this way")
  const play = (left: number[], weight: number): number => {
    let best = left.length ? -1 : 0
    left.forEach((stone, i) => {
      const result = weight + stone > rock ? 1 : -play(left.filter((_, j) => j !== i), weight + stone)
      best = Math.max(best, result)
    })
    return best
  }
  return stones.filter((stone, i) => stone > rock || play(stones.filter((_, j) => j !== i), stone) === -1).length
}
