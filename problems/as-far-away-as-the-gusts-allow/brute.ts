function solve(input: string) {
  const [[n], ...gusts] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 12) throw new Error("Too many choices for this way")

  function visit(i: number, x: number, y: number): number {
    if (i === n) return x * x + y * y
    return Math.max(visit(i + 1, x, y), visit(i + 1, x + gusts[i][0], y + gusts[i][1]))
  }

  return visit(0, 0, 0)
}
