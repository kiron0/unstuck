function solve(input: string) {
  const [[, first], heights, next] = input.trim().split("\n").map((line) => line.split(" ").map(Number))

  let last = 0
  for (let float = first; float !== 0; ) {
    const following = next[float - 1]
    next[float - 1] = last
    last = float
    float = following
  }

  let kept = 0
  let highest = 0
  for (let float = last; float !== 0; ) {
    const before = next[float - 1]
    if (heights[float - 1] >= highest) {
      highest = heights[float - 1]
      next[float - 1] = kept
      kept = float
    }
    float = before
  }

  const seen: number[] = []
  for (let float = kept; float !== 0; float = next[float - 1]) seen.push(float)
  return seen.join(" ")
}
