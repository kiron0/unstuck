function solve(input: string) {
  const [[n, k], ...paths] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 2500) throw new Error("Too many houses for this way")
  const near: number[][][] = Array.from({ length: n + 1 }, () => [])
  for (const [a, b, length] of paths) {
    near[a].push([b, length])
    near[b].push([a, length])
  }
  let pairs = 0
  for (let start = 1; start <= n; start++) {
    const open = [[start, 0, 0]]
    while (open.length) {
      const [house, from, distance] = open.pop()!
      if (house > start && distance <= k) pairs++
      for (const [next, length] of near[house]) if (next !== from) open.push([next, house, distance + length])
    }
  }
  return pairs
}
