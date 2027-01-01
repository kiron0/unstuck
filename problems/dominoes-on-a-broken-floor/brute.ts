function solve(input: string) {
  const [size, ...rows] = input.trim().split("\n")
  const [h, w] = size.split(" ").map(Number)
  const good = rows.join("").split("").filter((tile) => tile === ".").length
  if (good > 18) throw new Error("Too many ways for this way")
  const free = rows.map((row) => [...row].map((tile) => tile === "."))

  function most(place: number): number {
    if (place === h * w) return 0
    const row = Math.floor(place / w)
    const column = place % w
    let best = most(place + 1)
    if (!free[row][column]) return best
    for (const [down, right] of [[0, 1], [1, 0]]) {
      if (!free[row + down]?.[column + right]) continue
      free[row][column] = free[row + down][column + right] = false
      best = Math.max(best, 1 + most(place + 1))
      free[row][column] = free[row + down][column + right] = true
    }
    return best
  }

  return most(0)
}
