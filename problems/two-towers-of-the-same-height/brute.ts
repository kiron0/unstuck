function solve(input: string) {
  const [[n], heights] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 9) throw new Error("Too many blocks for this way")

  function build(i: number, left: number, right: number): number {
    if (i === n) return left === right ? left : 0
    return Math.max(
      build(i + 1, left, right),
      build(i + 1, left + heights[i], right),
      build(i + 1, left, right + heights[i]),
    )
  }

  return build(0, 0, 0)
}
