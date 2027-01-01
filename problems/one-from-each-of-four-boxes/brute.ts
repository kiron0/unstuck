function solve(input: string) {
  const [[n, s], ...boxes] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 20) throw new Error("Too many choices for this way")

  function count(box: number, rest: number): number {
    if (box === 4) return Number(rest === 0)
    return boxes[box].reduce((sum, value) => sum + count(box + 1, rest - value), 0)
  }

  return count(0, s)
}
