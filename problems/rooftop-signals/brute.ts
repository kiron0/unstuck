function solve(input: string) {
  const [n, ...heights] = input.trim().split(/\s+/).map(Number)
  let links = 0
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      const lower = Math.min(heights[i], heights[j])
      if (heights.slice(i + 1, j).every((height) => height < lower)) links++
    }
  }
  return links
}
