function solve(input: string) {
  const [, row] = input.trim().split("\n")
  if (row.length > 1000) throw new Error("The row is too long for this way")
  const worth = (from: number, to: number): bigint => {
    let total = 0n
    for (let start = from; start < to; ) {
      let depth = 0
      let end = start
      do depth += row[end++] === "(" ? 1 : -1
      while (depth > 0)
      total += end - start === 2 ? 1n : 2n * worth(start + 1, end - 1)
      start = end
    }
    return total
  }
  return String(worth(0, row.length) % 1000000007n)
}
