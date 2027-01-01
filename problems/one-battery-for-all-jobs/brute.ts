function solve(input: string) {
  const [[n], ...jobs] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 7) throw new Error("Too many orders for this way")

  function visit(left: number[][], used: number, start: number): number {
    if (left.length === 0) return start
    return Math.min(
      ...left.map(([use, need], i) =>
        visit(left.filter((_, j) => j !== i), used + use, Math.max(start, used + need)),
      ),
    )
  }

  return visit(jobs, 0, 0)
}
