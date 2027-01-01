function solve(input: string) {
  const [, ...heights] = input.trim().split("\n").map(Number)
  if (heights.length > 20 || heights.some((height) => height > 5)) throw new Error("Too many walls for this way")

  function count(height: number) {
    const full = 4 ** height - 1

    function fill(used: number): number {
      if (used === full) return 1
      let place = 0
      while ((used >> place) & 1) place++
      const column = place % 2
      const row = (place - column) / 2
      let sum = 0
      for (let width = 1; column + width <= 2; width++) {
        let next = used
        for (let high = 1; row + high <= height; high++) {
          const piece = (2 ** width - 1) << (column + 2 * (row + high - 1))
          if (next & piece) break
          next |= piece
          sum += fill(next)
        }
      }
      return sum
    }

    return fill(0)
  }

  return heights.map(count).join("\n")
}
