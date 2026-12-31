function solve(input: string) {
  const [[n, k], boxes] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (k > 3000) throw new Error("Too many boxes for this way")
  const results: [number, number][] = []
  for (let left = 0; left <= k; left++) {
    const row = [...boxes.slice(0, left), ...boxes.slice(n - (k - left))]
    results.push([row.reduce((sum, value) => sum + value, 0), left])
  }
  results.sort((a, b) => b[0] - a[0] || a[1] - b[1])
  return results[0].join(" ")
}
