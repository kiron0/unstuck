function solve(input: string) {
  const [[n], limits] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const plans = limits.reduce((product, limit) => Math.min(product * limit, 1000000), 1)
  if (plans > 20000) throw new Error("Too many plans for this way")

  function hasDip(heights: number[]) {
    return heights.some(
      (height, i) => heights.slice(0, i).some((other) => other > height) && heights.slice(i + 1).some((other) => other > height),
    )
  }

  function most(heights: number[], sum: number): number {
    if (heights.length === n) return hasDip(heights) ? 0 : sum
    let best = 0
    for (let height = 1; height <= limits[heights.length]; height++) {
      best = Math.max(best, most([...heights, height], sum + height))
    }
    return best
  }

  return most([], 0)
}
