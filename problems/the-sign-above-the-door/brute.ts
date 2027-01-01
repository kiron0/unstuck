function solve(input: string) {
  const [[n, door], heights] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 1500) throw new Error("Too many signs for this way")
  let best = 0
  for (let first = 0; first < door; first++) {
    let lowest = Infinity
    for (let last = first; last < n; last++) {
      lowest = Math.min(lowest, heights[last])
      if (last >= door - 1) best = Math.max(best, lowest * (last - first + 1))
    }
  }
  return best
}
