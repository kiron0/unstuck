function solve(input: string) {
  const [[n], heights, ...trails] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 1500) throw new Error("Too many walks for this way")
  const near: number[][] = Array.from({ length: n }, () => [])
  for (const [a, b] of trails) {
    near[a - 1].push(b - 1)
    near[b - 1].push(a - 1)
  }
  let found = 0
  for (let start = 0; start < n; start++) {
    const reached = new Set([start])
    for (const hut of reached) {
      for (const next of near[hut]) {
        if (heights[next] <= heights[start]) reached.add(next)
      }
    }
    for (const hut of reached) found += Number(hut !== start && heights[hut] === heights[start])
  }
  return found / 2
}
