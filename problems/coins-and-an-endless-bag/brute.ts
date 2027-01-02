function solve(input: string) {
  const [[h, w], ...board] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const squares = h * w
  const piles = board.flat()
  if (squares > 6 || piles.some((coins) => coins > 3)) throw new Error("Too many positions for this way")
  const weight = piles.map((_, i) => 4 ** (squares - 1 - i))
  const goal = piles.reduce((sum, coins, i) => sum + coins * weight[i], 0)
  const lost: boolean[] = []

  function reaches(position: number, square: number): boolean {
    const nextSquares = [square % w < w - 1 ? square + 1 : -1, square + w < squares ? square + w : -1].filter((next) => next >= 0)
    if (nextSquares.length === 0) return lost[position]
    return nextSquares.some((next) => {
      const coins = Math.floor(position / weight[next]) % 4
      return [0, 1, 2, 3].some((value) => reaches(position + (value - coins) * weight[next], next))
    })
  }

  function wins(position: number, square: number) {
    const coins = Math.floor(position / weight[square]) % 4
    for (let taken = 1; taken <= coins; taken++) {
      if (reaches(position - taken * weight[square], square)) return true
    }
    return false
  }

  for (let position = 0; position < goal; position++) lost.push(!piles.some((_, square) => wins(position, square)))
  return piles.filter((_, square) => wins(goal, square)).length
}
