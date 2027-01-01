function solve(input: string) {
  const [[h, w, limit], ...meadow] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (h * w > 400) throw new Error("Too many squares for this way")
  for (let side = Math.min(h, w); side > 0; side--) {
    for (let top = 0; top + side <= h; top++) {
      for (let left = 0; left + side <= w; left++) {
        const fields = meadow.slice(top, top + side).flatMap((row) => row.slice(left, left + side))
        if (fields.reduce((sum, ants) => sum + ants, 0) <= limit) return side
      }
    }
  }
  return 0
}
