function solve(input: string) {
  const [n, q, ...ways] = input.trim().split(/\s+/).map(Number)
  const next = Array.from({ length: n + 2 }, (_, board) => board)
  const find = (board: number) => {
    while (next[board] !== board) {
      next[board] = next[next[board]]
      board = next[board]
    }
    return board
  }

  const painter = Array<number>(n + 2).fill(0)
  for (let i = 0; i < q; i++) {
    const [from, to] = [ways[2 * i], ways[2 * i + 1]]
    for (let board = find(from); board <= to; board = find(board + 1)) {
      painter[board] = i + 1
      next[board] = board + 1
    }
  }

  return painter.slice(1, n + 1).join(" ")
}
