function solve(input: string) {
  const [n, k, ...tiles] = input.trim().split(/\s+/).map(Number)
  if (n > 1500) throw new Error("Too many tiles for this way")
  let [longest, first] = [0, 0]
  for (let start = 0; start < n; start++) {
    const count = new Map<number, number>()
    let most = 0
    for (let end = start; end < n; end++) {
      const amount = (count.get(tiles[end]) ?? 0) + 1
      count.set(tiles[end], amount)
      most = Math.max(most, amount)
      const length = end - start + 1
      if (length - most <= k && length > longest) [longest, first] = [length, start + 1]
    }
  }
  return `${longest} ${first}`
}
