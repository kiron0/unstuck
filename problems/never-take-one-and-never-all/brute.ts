function solve(input: string) {
  const [, piles] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const top = Math.max(...piles)
  if (top > 5000) throw new Error("Too many sizes for this way")
  const won = new Array<boolean>(top + 1).fill(false)
  for (let n = 1; n <= top; n++) {
    for (let take = 2; take < n; take++) {
      if (n % take === 0 && !won[n - take]) won[n] = true
    }
  }
  return piles.map((n) => (won[n] ? "first" : "second")).join("\n")
}
