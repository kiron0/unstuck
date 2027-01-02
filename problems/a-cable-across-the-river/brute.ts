function solve(input: string) {
  const [[l, r], ...prices] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (l * r > 12) throw new Error("Too many sets for this way")
  const cables = prices.flatMap((row, i) => row.map((price, j) => ({ i, j, price })))
  let best = Infinity
  for (let set = 1; set < 2 ** cables.length; set++) {
    const chosen = cables.filter((_, k) => set & (1 << k))
    if (new Set(chosen.map(({ i }) => i)).size < l || new Set(chosen.map(({ j }) => j)).size < r) continue
    best = Math.min(best, chosen.reduce((sum, { price }) => sum + price, 0))
  }
  return best
}
