function solve(input: string) {
  const [[n], heights] = input.trim().split("\n").map((line) => line.split(" ").map(Number))

  function clear(first: number, last: number, ground: number): number {
    if (first === last) return 0
    let lowest = first
    for (let i = first; i < last; i++) {
      if (heights[i] < heights[lowest]) lowest = i
    }
    const level = heights[lowest]
    const moves = level - ground + clear(first, lowest, level) + clear(lowest + 1, last, level)
    return Math.min(last - first, moves)
  }

  return clear(0, n, 0)
}
