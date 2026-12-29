function solve(input: string) {
  const [n, k, ...heights] = input.trim().split(/\s+/).map(Number)
  if (n * k * k > 3000000) throw new Error("Too many bushes for this way")
  let [least, first] = [Infinity, 0]
  for (let start = 0; start + k <= n; start++) {
    const stretch = heights.slice(start, start + k)
    for (const goal of stretch) {
      const work = stretch.reduce((sum, height) => sum + Math.abs(height - goal), 0)
      if (work < least) [least, first] = [work, start + 1]
    }
  }
  return `${least} ${first}`
}
