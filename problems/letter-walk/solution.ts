function solve(input: string) {
  const [first, word, ...board] = input.trim().split("\n")
  const [n, m] = first.split(" ").map(Number)
  const used = Array.from({ length: n }, () => Array<boolean>(m).fill(false))

  const trace = (row: number, column: number, at: number): number => {
    if (board[row]?.[column] !== word[at] || used[row][column]) return 0
    if (at === word.length - 1) return 1

    used[row][column] = true
    let ways = 0
    ways += trace(row - 1, column, at + 1)
    ways += trace(row + 1, column, at + 1)
    ways += trace(row, column - 1, at + 1)
    ways += trace(row, column + 1, at + 1)
    used[row][column] = false
    return ways
  }

  let total = 0
  for (let row = 0; row < n; row++) {
    for (let column = 0; column < m; column++) total += trace(row, column, 0)
  }

  return total
}
