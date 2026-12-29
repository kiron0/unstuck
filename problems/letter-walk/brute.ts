function solve(input: string) {
  const [first, word, ...board] = input.trim().split("\n")
  const [n, m] = first.split(" ").map(Number)
  if (n * m > 12 || word.length > 7) throw new Error("Too many walks for this way")
  let walks = board.flatMap((_, row) => Array.from({ length: m }, (_, column) => [[row, column]]))
  for (let step = 1; step < word.length; step++) {
    walks = walks.flatMap((walk) =>
      board.flatMap((_, row) =>
        Array.from({ length: m }, (_, column) => [row, column])
          .filter(([row, column]) => Math.abs(row - walk[step - 1][0]) + Math.abs(column - walk[step - 1][1]) === 1)
          .filter(([row, column]) => !walk.some((tile) => tile[0] === row && tile[1] === column))
          .map((tile) => [...walk, tile]),
      ),
    )
  }
  return walks.filter((walk) => walk.map(([row, column]) => board[row][column]).join("") === word).length
}
