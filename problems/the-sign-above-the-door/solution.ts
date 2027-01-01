function solve(input: string) {
  const [[n, door], heights] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  let first = door - 1
  let last = door - 1
  let lowest = heights[first]
  let best = lowest
  while (last - first + 1 < n) {
    const goLeft = (heights[first - 1] ?? 0) > (heights[last + 1] ?? 0)
    const wall = goLeft ? --first : ++last
    lowest = Math.min(lowest, heights[wall])
    best = Math.max(best, lowest * (last - first + 1))
  }
  return best
}
