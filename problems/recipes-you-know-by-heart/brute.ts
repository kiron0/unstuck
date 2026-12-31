function solve(input: string) {
  const [[n], recipes] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 3000) throw new Error("Too many recipes for this way")
  let best = 0
  for (let h = 1; h <= n; h++) {
    if (recipes.filter((times) => times >= h).length >= h) best = h
  }
  return String(best)
}
