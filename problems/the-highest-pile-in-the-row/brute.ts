function solve(input: string) {
  const [n, k, stones] = input.trim().split(" ").map(Number)
  if (n > 1000 || stones > 5000) throw new Error("Too many stones for this way")
  for (let height = stones; height > 1; height--) {
    let needed = 0
    for (let pile = 1; pile <= n; pile++) needed += Math.max(1, height - Math.abs(pile - k))
    if (needed <= stones) return height
  }
  return 1
}
